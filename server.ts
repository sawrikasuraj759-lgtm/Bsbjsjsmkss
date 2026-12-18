import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, '.data');
const AUTH_STORE_PATH = path.resolve(DATA_DIR, 'admin-auth.json');

// Ephemeral fallback signing key when SESSION_SECRET isn't provided in env
const SIGNING_KEY =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 6;

interface StoredCredential {
  salt: string;
  hash: string;
  updatedAt: string;
}

interface TokenPayload {
  sub: 'admin';
  jti: string;
  iat: number;
  exp: number;
}

const revokedTokens = new Map<string, number>();
const loginFailures = new Map<string, { count: number; resetAt: number }>();

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function readStoredCredential(): StoredCredential | null {
  try {
    if (!fs.existsSync(AUTH_STORE_PATH)) return null;
    const raw = fs.readFileSync(AUTH_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredCredential>;
    if (
      typeof parsed.salt === 'string' &&
      parsed.salt.length >= 16 &&
      typeof parsed.hash === 'string' &&
      parsed.hash.length >= 64
    ) {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function hashPasswordScrypt(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64);
  return {
    salt,
    hash: derived.toString('hex'),
  };
}

function verifyPasswordScrypt(password: string, stored: StoredCredential): boolean {
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const storedBuf = Buffer.from(stored.hash, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function verifyEnvPasscode(candidate: string, configured: string): boolean {
  // Compare SHA-256 digests so timingEqual handles differing string lengths safely
  const candidateDigest = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const configuredDigest = crypto.createHash('sha256').update(configured, 'utf8').digest();
  return crypto.timingSafeEqual(candidateDigest, configuredDigest);
}

function createSignedToken(): string {
  const now = Date.now();
  const payload: TokenPayload = {
    sub: 'admin',
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + TOKEN_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SIGNING_KEY).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifySignedToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SIGNING_KEY)
    .update(payloadB64)
    .digest('base64url');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as TokenPayload;
    if (parsed.sub !== 'admin' || typeof parsed.exp !== 'number' || typeof parsed.jti !== 'string') {
      return null;
    }
    if (Date.now() > parsed.exp) return null;

    // Clean expired revocations lazily
    for (const [jti, exp] of revokedTokens.entries()) {
      if (Date.now() > exp) revokedTokens.delete(jti);
    }
    if (revokedTokens.has(parsed.jti)) return null;

    return parsed;
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

function requireAdminToken(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const payload = verifySignedToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  res.locals.adminTokenPayload = payload;
  next();
}

function getClientKey(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(clientKey: string): { blocked: boolean; retryAfterSec: number } {
  const entry = loginFailures.get(clientKey);
  if (!entry) return { blocked: false, retryAfterSec: 0 };
  if (Date.now() > entry.resetAt) {
    loginFailures.delete(clientKey);
    return { blocked: false, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    return {
      blocked: true,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - Date.now()) / 1000)),
    };
  }
  return { blocked: false, retryAfterSec: 0 };
}

function recordFailure(clientKey: string): void {
  const now = Date.now();
  const existing = loginFailures.get(clientKey);
  if (!existing || now > existing.resetAt) {
    loginFailures.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    loginFailures.set(clientKey, { count: existing.count + 1, resetAt: existing.resetAt });
  }
}

function clearFailures(clientKey: string): void {
  loginFailures.delete(clientKey);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // 1. Admin Auth Status (never reveals secret values)
  app.get('/api/admin/auth/status', (_req, res) => {
    const envPass = getEnvPasscode();
    if (envPass.length > 0) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    const stored = readStoredCredential();
    if (stored) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'unclaimed' });
  });

  // 2. One-Time First-Run Bootstrap Claim Route
  app.post('/api/admin/auth/setup', (req, res) => {
    if (getEnvPasscode().length > 0 || readStoredCredential() !== null) {
      res.status(409).json({
        error: 'Admin password is already configured. Please sign in with your password.',
      });
      return;
    }

    const body = req.body as { password?: unknown; confirmPassword?: unknown };
    const password = typeof body?.password === 'string' ? body.password : '';
    const confirmPassword = typeof body?.confirmPassword === 'string' ? body.confirmPassword : '';

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        error: 'Password must be between 8 and 128 characters.',
      });
      return;
    }
    if (password !== confirmPassword) {
      res.status(400).json({ error: 'Passwords do not match.' });
      return;
    }

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
      const { salt, hash } = hashPasswordScrypt(password);
      const record: StoredCredential = {
        salt,
        hash,
        updatedAt: new Date().toISOString(),
      };
      // Atomic exclusive creation prevents race conditions
      fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify(record), {
        encoding: 'utf8',
        mode: 0o600,
        flag: 'wx',
      });
      const token = createSignedToken();
      res.status(201).json({ token, mode: 'claimed' });
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === 'EEXIST') {
        res.status(409).json({
          error: 'Admin password has already been claimed. Please sign in.',
        });
        return;
      }
      res.status(500).json({ error: 'Could not store admin credential safely.' });
    }
  });

  // 3. Server-Verified Password Login
  app.post('/api/admin/auth/login', (req, res) => {
    const clientKey = getClientKey(req);
    const rate = checkRateLimit(clientKey);
    if (rate.blocked) {
      res.status(429).json({
        error: `Too many incorrect attempts. Try again in ${Math.ceil(rate.retryAfterSec / 60)} minute(s).`,
      });
      return;
    }

    const body = req.body as { password?: unknown };
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!password || password.length > 256) {
      res.status(400).json({ error: 'Please enter the admin password.' });
      return;
    }

    const envPass = getEnvPasscode();
    let verified = false;

    if (envPass.length > 0) {
      verified = verifyEnvPasscode(password, envPass);
    } else {
      const stored = readStoredCredential();
      if (!stored) {
        res.status(409).json({ error: 'Admin password has not been set yet.' });
        return;
      }
      verified = verifyPasswordScrypt(password, stored);
    }

    if (!verified) {
      recordFailure(clientKey);
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    clearFailures(clientKey);
    const token = createSignedToken();
    res.json({ token });
  });

  // 4. Verify Active Session Token
  app.post('/api/admin/auth/verify', requireAdminToken, (_req, res) => {
    res.json({ valid: true });
  });

  // 5. Change Password (requires active session token; blocked if controlled by env secret)
  app.post('/api/admin/auth/change-password', requireAdminToken, (req, res) => {
    if (getEnvPasscode().length > 0) {
      res.status(403).json({
        error: 'Password is managed via ADMIN_PASSCODE environment secret.',
      });
      return;
    }
    const stored = readStoredCredential();
    if (!stored) {
      res.status(409).json({ error: 'No stored credential found.' });
      return;
    }

    const body = req.body as {
      currentPassword?: unknown;
      newPassword?: unknown;
      confirmPassword?: unknown;
    };
    const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : '';
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';
    const confirmPassword = typeof body?.confirmPassword === 'string' ? body.confirmPassword : '';

    if (!verifyPasswordScrypt(currentPassword, stored)) {
      res.status(401).json({ error: 'Current admin password is incorrect.' });
      return;
    }
    if (newPassword.length < 8 || newPassword.length > 128) {
      res.status(400).json({ error: 'New password must be 8 to 128 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      res.status(400).json({ error: 'New passwords do not match.' });
      return;
    }

    const { salt, hash } = hashPasswordScrypt(newPassword);
    const nextRecord: StoredCredential = {
      salt,
      hash,
      updatedAt: new Date().toISOString(),
    };

    const tempPath = path.resolve(DATA_DIR, `admin-auth.${crypto.randomUUID()}.tmp`);
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(tempPath, JSON.stringify(nextRecord), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tempPath, AUTH_STORE_PATH);

    const prevPayload = res.locals.adminTokenPayload as TokenPayload | undefined;
    if (prevPayload) {
      revokedTokens.set(prevPayload.jti, prevPayload.exp);
    }

    const nextToken = createSignedToken();
    res.json({ token: nextToken });
  });

  // 6. Lock / Logout (immediately revokes token server-side)
  app.post('/api/admin/auth/logout', requireAdminToken, (_req, res) => {
    const payload = res.locals.adminTokenPayload as TokenPayload | undefined;
    if (payload) {
      revokedTokens.set(payload.jti, payload.exp);
    }
    res.json({ locked: true });
  });

  // Mount Vite in development or serve built dist/ in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*splat', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tharanga TVS Motors server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();

import { useEffect, useRef, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { collection, doc, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { ArrowUp, PhoneCall } from 'lucide-react';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { CartDrawer } from './components/CartDrawer';
import { CategoryPage } from './components/CategoryPage';
import { CategoryStrip } from './components/CategoryStrip';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import { FeatureAndServices } from './components/FeatureAndServices';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeasingPage } from './components/LeasingPage';
import { Navbar } from './components/Navbar';
import { ReviewsAndGallery } from './components/ReviewsAndGallery';
import { ServiceBookingPage } from './components/ServiceBookingPage';
import { ShowroomMapSection } from './components/ShowroomMapSection';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  DEFAULT_CONTACT,
  STARTER_CATEGORIES,
  STARTER_VEHICLES,
  buildWhatsAppUrl,
  formatLkr,
  formatTelHref,
} from './data/showroomData';
import { OperationType, auth, db, handleFirestoreError } from './firebase';
import {
  CartItem,
  ContactConfig,
  CustomerReviewRecord,
  FilterCategory,
  Language,
  ShowroomCategoryRecord,
  Vehicle,
} from './types/showroom';

const CART_STORAGE_KEY = 'tharanga_motors_cart_v1';
const LANG_STORAGE_KEY = 'tharanga_lang_v1';

function readStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'si' ? 'si' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(STARTER_VEHICLES);
  const [categories, setCategories] = useState<ShowroomCategoryRecord[]>(STARTER_CATEGORIES);
  const [cloudHasCatalog, setCloudHasCatalog] = useState(false);
  const [cloudHasCategories, setCloudHasCategories] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(readStoredCart);
  const [contact, setContact] = useState<ContactConfig>(DEFAULT_CONTACT);
  const [reviews, setReviews] = useState<CustomerReviewRecord[]>([]);
  const [language, setLanguage] = useState<Language>(readStoredLanguage);

  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [adminSessionToken, setAdminSessionToken] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<'home' | 'category' | 'leasing' | 'service' | 'admin'>(
    () =>
      typeof window !== 'undefined' && window.location.hash === '#tm-vault'
        ? 'admin'
        : 'home',
  );
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('Bike');
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [categorySearchHint, setCategorySearchHint] = useState('');

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [quoteVehicleName, setQuoteVehicleName] = useState<string | undefined>(undefined);
  const [cartOpen, setCartOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const loadingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#tm-vault') {
        setViewMode('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setViewMode('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Live Firestore listener for public catalog
  useEffect(() => {
    if (!authReady) return;
    const path = 'catalog';
    const q = query(collection(db, path), limit(50));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (snapshot.empty) {
          setCloudHasCatalog(false);
          setVehicles(STARTER_VEHICLES);
          return;
        }
        setCloudHasCatalog(true);
        const list: Vehicle[] = snapshot.docs.map((docSnap) => {
          const item = docSnap.data();
          const numeric = Number(item.priceNumeric || 0);
          return {
            id: String(item.id || docSnap.id),
            sku: String(item.sku || 'TTM-001'),
            name: String(item.name || 'Showroom Model'),
            type: item.type || 'Bike',
            brand: item.brand || 'TVS',
            priceNumeric: numeric,
            price: formatLkr(numeric),
            availability: item.availability === 'Pre-Order' ? 'Pre-Order' : 'In Stock',
            isVehicle:
              typeof item.isVehicle === 'boolean' ? item.isVehicle : item.type !== 'Parts',
            variants:
              Array.isArray(item.variants) && item.variants.length > 0
                ? item.variants
                : ['Standard'],
            image: String(item.image || ''),
            imageStyle: item.imageStyle === 'cutout' ? 'cutout' : 'scene',
            summary: String(item.summary || ''),
            highlights: Array.isArray(item.highlights) ? item.highlights : [],
            specs: {
              engine: String(item.specs?.engine || 'Standard Spec'),
              transmission: String(item.specs?.transmission || 'Standard'),
              keyFeature: String(item.specs?.keyFeature || 'Authorized Stock'),
              warranty: String(item.specs?.warranty || 'Manufacturer Warranty'),
            },
          };
        });
        setVehicles(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );
    return unsubscribe;
  }, [authReady]);

  // Live Firestore listener for public showroom categories
  useEffect(() => {
    if (!authReady) return;
    const path = 'categories';
    const q = query(collection(db, path), limit(30));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (snapshot.empty) {
          setCloudHasCategories(false);
          setCategories(STARTER_CATEGORIES);
          return;
        }
        setCloudHasCategories(true);
        const list: ShowroomCategoryRecord[] = snapshot.docs
          .map((docSnap): ShowroomCategoryRecord => {
            const data = docSnap.data();
            return {
              id: String(data.id || docSnap.id),
              titleEn: String(data.titleEn || docSnap.id),
              titleSi: String(data.titleSi || data.titleEn || docSnap.id),
              subtitleEn: String(data.subtitleEn || ''),
              subtitleSi: String(data.subtitleSi || ''),
              descriptionEn: String(data.descriptionEn || ''),
              descriptionSi: String(data.descriptionSi || ''),
              image: String(data.image || ''),
              imageStyle: data.imageStyle === 'cutout' ? 'cutout' : 'scene',
              isVehicleCategory:
                typeof data.isVehicleCategory === 'boolean' ? data.isVehicleCategory : true,
              sortOrder: Number(data.sortOrder ?? 10),
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setCategories(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );
    return unsubscribe;
  }, [authReady]);

  // Live Firestore listener for public showroom contact numbers
  useEffect(() => {
    if (!authReady) return;
    const path = 'settings/showroom';
    const unsubscribe = onSnapshot(
      doc(db, 'settings', 'showroom'),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data();
        setContact({
          p1: String(data.p1 || DEFAULT_CONTACT.p1),
          p2: typeof data.p2 === 'string' ? data.p2 : '',
          wa: String(data.wa || DEFAULT_CONTACT.wa),
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      },
    );
    return unsubscribe;
  }, [authReady]);

  // Live Firestore listener for verified customer reviews
  useEffect(() => {
    if (!authReady) return;
    const path = 'reviews';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: CustomerReviewRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            authorUid: String(data.authorUid || ''),
            reviewerName: String(data.reviewerName || 'Customer'),
            town: String(data.town || 'Kantale'),
            vehicleModel: String(data.vehicleModel || 'TVS'),
            rating: Number(data.rating || 5),
            comment: String(data.comment || ''),
            verified: Boolean(data.verified),
            createdAtLabel: data.createdAt?.toDate
              ? data.createdAt.toDate().toLocaleDateString('en-LK')
              : 'Verified',
          };
        });
        setReviews(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );
    return unsubscribe;
  }, [authReady]);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) {
        window.clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const compareVehicles = vehicles.filter((v) => compareIds.includes(v.id));

  const handleToggleCompare = (vehicle: Vehicle) => {
    setCompareIds((prev) => {
      if (prev.includes(vehicle.id)) {
        return prev.filter((id) => id !== vehicle.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), vehicle.id];
      }
      return [...prev, vehicle.id];
    });
  };

  const handleAddToCart = (vehicle: Vehicle, variant: string, quantity = 1) => {
    const chosenVariant = variant || vehicle.variants[0] || 'Standard';
    const key = `${vehicle.id}__${chosenVariant}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: vehicle.id,
          sku: vehicle.sku,
          name: vehicle.name,
          type: vehicle.type,
          brand: vehicle.brand,
          variant: chosenVariant,
          unitPrice: vehicle.priceNumeric,
          quantity,
          image: vehicle.image,
          imageStyle: vehicle.imageStyle,
          isVehicle: vehicle.isVehicle,
        },
      ];
    });
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const triggerPageLoading = () => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
    }
    setIsCategoryLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    loadingTimerRef.current = window.setTimeout(() => {
      setIsCategoryLoading(false);
      loadingTimerRef.current = null;
    }, 380);
  };

  const openCategoryPage = (category: FilterCategory, searchHint?: string) => {
    setSelectedCategory(category);
    setCategorySearchHint(searchHint || '');
    setViewMode('category');
    triggerPageLoading();
  };

  const openLeasingPage = () => {
    setViewMode('leasing');
    triggerPageLoading();
  };

  const openServicePage = () => {
    setViewMode('service');
    triggerPageLoading();
  };

  const handleNavigateHome = (sectionId?: string) => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
    setIsCategoryLoading(false);
    setViewMode('home');

    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  const handleFocusSearch = () => {
    openCategoryPage('All');
  };

  const handleRequestQuote = (vehicleName: string) => {
    setQuoteVehicleName(vehicleName);
    setSelectedVehicle(null);
    setCompareOpen(false);
    openLeasingPage();
  };

  const floatingWaHref = buildWhatsAppUrl(
    contact.wa,
    'Hello THARANGA TVS MOTORS, I would like assistance with an order or vehicle enquiry.',
  );

  if (viewMode === 'admin') {
    return (
      <>
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <AdminDashboardPage
          vehicles={vehicles}
          categories={categories}
          contact={contact}
          reviews={reviews}
          currentUser={currentUser}
          cloudHasCatalog={cloudHasCatalog}
          cloudHasCategories={cloudHasCategories}
          adminSessionToken={adminSessionToken}
          language={language}
          onAdminAuthenticated={(token) => setAdminSessionToken(token)}
          onLockAdmin={() => {
            setAdminSessionToken(null);
            if (typeof window !== 'undefined' && window.location.hash === '#tm-vault') {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            handleNavigateHome();
          }}
          onExitAdmin={() => {
            if (typeof window !== 'undefined' && window.location.hash === '#tm-vault') {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            handleNavigateHome();
          }}
          onOpenLeasingPage={openLeasingPage}
          onOpenServicePage={openServicePage}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0b2545]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        cartCount={cartCount}
        activeCategory={viewMode === 'category' ? selectedCategory : null}
        categories={categories}
        language={language}
        onToggleLanguage={setLanguage}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={openCategoryPage}
        onOpenCart={() => setCartOpen(true)}
        onFocusSearch={handleFocusSearch}
      />

      <main className="flex-1">
        {viewMode === 'home' ? (
          <>
            <HeroSection
              language={language}
              onSelectCategory={openCategoryPage}
              onOpenLeasing={openLeasingPage}
              onOpenServiceBooking={openServicePage}
            />

            <CategoryStrip
              vehicles={vehicles}
              categories={categories}
              language={language}
              onSelectCategory={openCategoryPage}
            />

            <FeatureAndServices language={language} onOpenLeasing={openLeasingPage} />

            <ShowroomMapSection contact={contact} language={language} />

            <ReviewsAndGallery
              reviews={reviews}
              vehicles={vehicles}
              currentUser={currentUser}
              language={language}
            />
          </>
        ) : viewMode === 'leasing' ? (
          <LeasingPage
            vehicles={vehicles}
            contact={contact}
            language={language}
            isLoading={isCategoryLoading}
            preselectedVehicleName={quoteVehicleName}
            onBackHome={() => handleNavigateHome()}
            onOpenServicePage={openServicePage}
          />
        ) : viewMode === 'service' ? (
          <ServiceBookingPage
            vehicles={vehicles}
            categories={categories}
            contact={contact}
            language={language}
            isLoading={isCategoryLoading}
            onBackHome={() => handleNavigateHome()}
            onOpenLeasingPage={openLeasingPage}
          />
        ) : (
          <CategoryPage
            category={selectedCategory}
            vehicles={vehicles}
            categories={categories}
            isLoading={isCategoryLoading}
            language={language}
            compareIds={compareIds}
            initialSearchQuery={categorySearchHint}
            onBackHome={() => handleNavigateHome()}
            onSwitchCategory={(cat) => openCategoryPage(cat)}
            onAddToCart={handleAddToCart}
            onOpenQuickView={setSelectedVehicle}
            onRequestQuote={handleRequestQuote}
            onToggleCompare={handleToggleCompare}
          />
        )}
      </main>

      <Footer
        contact={contact}
        categories={categories}
        language={language}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={openCategoryPage}
        onOpenLeasingPage={openLeasingPage}
        onOpenServicePage={openServicePage}
        onOpenAdmin={() => {
          setViewMode('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Compare Bar */}
      <CompareBar
        items={compareVehicles}
        language={language}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onClear={() => setCompareIds([])}
        onOpenModal={() => setCompareOpen(true)}
      />

      {/* Floating Quick-Contact & Back-to-Top Dock */}
      <div className="fixed right-4 bottom-4 sm:right-5 sm:bottom-5 z-20 flex flex-col items-end gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={language === 'si' ? 'ඉහළට යන්න' : 'Back to top'}
            className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md hover:bg-[#0052cc] border border-blue-200 text-[#0052cc] hover:text-white grid place-items-center shadow-[0_8px_22px_rgba(11,37,69,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={formatTelHref(contact.p1)}
          aria-label={language === 'si' ? 'දුරකථන ඇමතුමක් ගන්න' : `Call ${contact.p1}`}
          className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md hover:bg-[#0052cc] border border-blue-200 text-[#0052cc] hover:text-white grid place-items-center shadow-[0_8px_22px_rgba(11,37,69,0.16)] transition-all hover:-translate-y-0.5"
        >
          <PhoneCall className="w-4 h-4" />
        </a>

        <a
          href={floatingWaHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Tharanga TVS Motors on WhatsApp"
          className="group inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] border-2 border-white text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] transition-all duration-200 hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
          <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
            {language === 'si' ? 'WhatsApp අමතන්න' : 'WhatsApp Chat'}
          </span>
        </a>
      </div>

      <CompareModal
        isOpen={compareOpen}
        items={compareVehicles}
        language={language}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onAddToCart={(v, variant, qty) => {
          handleAddToCart(v, variant, qty);
          setCartOpen(true);
        }}
        onRequestQuote={handleRequestQuote}
      />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onAddToCart={(vehicle, variant, qty) => {
          handleAddToCart(vehicle, variant, qty);
          setCartOpen(true);
        }}
        onRequestQuote={handleRequestQuote}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        contact={contact}
        language={language}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

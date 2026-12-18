import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SHOWROOM_SERVICES } from '../data/showroomData';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types/showroom';
import { ScrollReveal } from './ScrollReveal';

interface FeatureAndServicesProps {
  language: Language;
  onOpenLeasing: () => void;
}

const SERVICES_SI = [
  {
    index: '01.',
    title: 'ඔන්ලයින් වෙන්කිරීම සහ COD',
    description:
      'මෝටර් බයික්, ට්‍රැක්ටර් හෝ අමතර කොටස් බෑගයට එක් කර කන්තලේ ශෝරූම් එකෙන් ලබාගැනීමට හෝ නිවසට ගෙන්වා ගන්න.',
  },
  {
    index: '02.',
    title: 'ලීසිං සහ RMV ලියාපදිංචිය',
    description:
      'ශ්‍රී ලංකාවේ ප්‍රමුඛ මූල්‍ය ආයතන සමඟ ඉක්මන් ලීසිං ලේඛන කටයුතු සහ එක්දින RMV අංක තහඩු ලියාපදිංචිය.',
  },
  {
    index: '03.',
    title: '100% නියම OEM අමතර කොටස්',
    description:
      'TVS, TAFE සහ SUMO ඔරිජිනල් ෆිල්ටර්, එන්ජින් ඔයිල්, බ්‍රේක් පෑඩ් සහ ආරක්ෂිත හෙල්මට් තොග.',
  },
  {
    index: '04.',
    title: 'බලයලත් වගකීම හා සේවාව',
    description:
      'කන්තලේ බලයලත් සේවා මධ්‍යස්ථානයේදී වගකීම් කාලය තුළ නියමිත සේවා හා අලුත්වැඩියා කටයුතු.',
  },
];

export const FeatureAndServices: React.FC<FeatureAndServicesProps> = ({
  language,
  onOpenLeasing,
}) => {
  const t = TRANSLATIONS[language].services;
  const serviceCards = language === 'si' ? SERVICES_SI : SHOWROOM_SERVICES;

  return (
    <section id="services" className="bg-[#f3f7fc] border-t border-blue-100 py-14 lg:py-16">
      <div className="max-w-[1280px] w-[92%] mx-auto space-y-10">
        {/* Dealership Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-[0_10px_32px_rgba(11,37,69,0.06)]">
          <ScrollReveal direction="right" className="relative min-h-[260px] lg:min-h-[360px] overflow-hidden">
            <img
              src="/src/assets/images/showroom_bay_genuine_1797511955823.jpg"
              alt="Tharanga TVS Motors Kantale showroom and service floor"
              className="w-full h-full object-cover object-center"
            />
          </ScrollReveal>

          <ScrollReveal direction="left" className="px-6 py-10 sm:px-10 lg:px-12 flex flex-col justify-center">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#0052cc] uppercase">
              {t.kicker}
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0b2545] leading-tight mt-2.5 mb-3 [text-wrap:balance]">
              {t.heading}
            </h2>
            <p className="text-sm text-[#3b5b80] leading-relaxed max-w-md">{t.body}</p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenLeasing}
                className="inline-flex items-center gap-2 bg-[#0052cc] hover:bg-[#003d99] text-white px-5 py-3 text-xs font-bold tracking-wide rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {t.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* 4-Column Showroom Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {serviceCards.map((service, idx) => (
            <ScrollReveal key={service.index} delayMs={idx * 75} direction="up" className="h-full">
              <div className="h-full bg-white/95 backdrop-blur-sm border border-blue-100 border-t-2 border-t-blue-100 hover:border-[#0052cc]/40 hover:border-t-[#0052cc] rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-[0_4px_18px_rgba(11,37,69,0.04)] hover:shadow-[0_14px_30px_rgba(0,82,204,0.1)]">
                <div>
                  <span className="font-display text-2xl font-extrabold text-[#0052cc] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="font-sans text-sm font-bold text-[#0b2545] mt-2 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#47688c] leading-relaxed">{service.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Wrench, Zap } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { FilterCategory, Language } from '../types/showroom';

interface HeroSectionProps {
  language: Language;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenLeasing: () => void;
  onOpenServiceBooking: () => void;
}

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  category: FilterCategory;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/src/assets/images/hero_tvs_showroom_1797511058105.jpg',
    alt: 'Tharanga TVS Motors Kantale Showroom',
    label: 'Kantale Flagship Showroom',
    category: 'All',
  },
  {
    src: '/src/assets/images/tvs_apache_studio_1797511955217.jpg',
    alt: 'TVS Apache RTR 200 4V Motorcycle',
    label: 'TVS Apache RTR 200 4V',
    category: 'Bike',
  },
  {
    src: '/src/assets/images/tvs_raider_studio_1797511958907.jpg',
    alt: 'TVS Raider 125 Sport Edition Motorcycle',
    label: 'TVS Raider 125 Sport',
    category: 'Bike',
  },
  {
    src: '/src/assets/images/tvs_scooter_studio_1797511957841.jpg',
    alt: 'TVS Ntorq 125 XT Performance Scooter',
    label: 'TVS Ntorq 125 XT',
    category: 'Scooter',
  },
  {
    src: '/assets/aistudio/1797512556086_bd7ec821.jpg',
    alt: 'TAFE 241 DI Agricultural Tractor in Paddy Field',
    label: 'TAFE 241 DI Tractor',
    category: 'Tractor',
  },
  {
    src: '/assets/aistudio/1797512547512_c26f076d.jpg',
    alt: 'TAFE 45 DI OIB Tractor',
    label: 'TAFE 45 DI (OIB)',
    category: 'Tractor',
  },
  {
    src: '/src/assets/images/sumo_harvester_studio_1797511958461.jpg',
    alt: 'Browns World SUMO Combine Harvester',
    label: 'Browns World SUMO Harvester',
    category: 'Harvester',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onSelectCategory,
  onOpenLeasing,
  onOpenServiceBooking,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const t = TRANSLATIONS[language].hero;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slideIndex]);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleExplore = (cat: FilterCategory) => {
    onSelectCategory(cat);
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section id="home" className="relative bg-[#071f47] overflow-hidden">
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Slow Cinematic Vehicle Background Slideshow */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={!isActive}
              className={`hero-slide-layer absolute inset-0 w-full h-full object-cover object-center ${
                isActive
                  ? 'opacity-90 scale-100 translate-x-0 z-0'
                  : 'opacity-0 scale-[1.08] translate-x-3 z-0 pointer-events-none'
              }`}
            />
          );
        })}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061c42]/95 via-[#0a2c63]/80 to-[#0d47a1]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#061c42]/85 via-transparent to-[#061c42]/30"
        />

        <div className="relative z-10 max-w-[1280px] w-[92%] mx-auto py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          {/* Left Hero Copy */}
          <div className="max-w-[560px] animate-rise-in">
            <p className="text-[11px] font-bold tracking-[0.25em] text-blue-200 uppercase">
              {t.kicker}
            </p>
            <h1 className="font-sans text-white font-semibold leading-[1.06] tracking-tight text-[clamp(2.4rem,5vw,3.95rem)] mt-4 mb-5 [text-wrap:balance]">
              {t.titleLead}{' '}
              <span className="block">
                {language === 'en' ? 'is ' : ''}
                <span className="text-[#93c5fd] italic font-bold">{t.titleBrand}</span>
              </span>
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-[460px]">
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <button
                type="button"
                onClick={() => handleExplore('All')}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-blue-50 text-[#0052cc] px-6 py-3.5 text-xs font-bold tracking-wide rounded-full whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 shadow-[0_8px_28px_rgba(0,42,115,0.35)] cursor-pointer"
              >
                {t.exploreBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenLeasing}
                className="inline-flex items-center gap-2 border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 text-xs font-semibold tracking-wide rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-[#93c5fd]" />
                {t.calculatorBtn}
              </button>
              <button
                type="button"
                onClick={onOpenServiceBooking}
                className="inline-flex items-center gap-2 border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 text-xs font-semibold tracking-wide rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5 text-[#93c5fd]" />
                {language === 'si' ? 'සර්විස් වෙන්කිරීම' : 'Book Service'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Slide Switcher, Glass Arrows & Progress Bar */}
        <div className="absolute bottom-4 left-0 right-0 z-10 max-w-[1280px] w-[92%] mx-auto flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleExplore(activeSlide.category)}
            className="text-xs font-semibold text-blue-100 hover:text-white inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            <span>
              {t.featured}: {activeSlide.label}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#93c5fd]" />
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-label="Hero showcase slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Show ${slide.label}`}
                    className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-10 bg-white/30' : 'w-2.5 bg-white/35 hover:bg-white/65'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`prog-${slideIndex}`}
                        className="block w-full h-full bg-white rounded-full animate-hero-progress"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous hero slide"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white grid place-items-center transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next hero slide"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white grid place-items-center transition-all hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

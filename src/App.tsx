import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentificationSection } from './components/IdentificationSection';
import { MenopauseSection } from './components/MenopauseSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ConsultationSection } from './components/ConsultationSection';
import { SocialProofSection } from './components/SocialProofSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { ClosingFooterSection } from './components/ClosingFooterSection';
import { ScheduleCta } from './components/ScheduleCta';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);

  // Mobile fixed bottom CTA bar: visible from Section 2 onward, hidden at Hero & Footer
  useEffect(() => {
    const heroEl = heroRef.current;
    const footerEl = footerRef.current;
    if (!heroEl || !footerEl) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    const footerObserver = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );

    heroObserver.observe(heroEl);
    footerObserver.observe(footerEl);
    return () => {
      heroObserver.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  // GSAP + ScrollTrigger Motion Choreography (GPU transform / opacity / clip-path only)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero Mask Rise (Subir da máscara) — enters once on load
        gsap.from('[data-hero-mask]', {
          yPercent: 108,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'transform',
        });

        gsap.from('[data-hero-fade]', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          stagger: 0.07,
          delay: 0.14,
          clearProps: 'transform,opacity',
        });

        gsap.from('[data-hero-media]', {
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.08,
          clearProps: 'transform,opacity',
        });

        // 2. Parallax Hero (opposing subtle depth between billboard name & portrait)
        gsap.from('[data-billboard-text]', {
          opacity: 0,
          scale: 0.96,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.to('[data-billboard-text]', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#topo',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to('[data-hero-parallax]', {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#topo',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        // Arcos do hero: desenham-se atrás do nome, de dentro para fora
        gsap.fromTo(
          '[data-hero-arc]',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: 0.14, delay: 0.35 },
        );

        // Revelação em arco: a seção escura sobe com a forma do arco do hero e se abre
        const isWide = window.matchMedia('(min-width: 768px)').matches;
        const archRadius = isWide ? 420 : 170;
        gsap.fromTo(
          '[data-arch-reveal]',
          {
            clipPath: `inset(0% ${isWide ? 9 : 5}% 0% ${isWide ? 9 : 5}% round ${archRadius}px ${archRadius}px 0px 0px)`,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-arch-reveal]',
              start: 'top 92%',
              end: 'top 18%',
              scrub: 0.4,
            },
          },
        );

        // Cantos da moldura editorial encaixam-se nas fotos
        gsap.utils.toArray<HTMLElement>('[data-corner]').forEach((corner) => {
          gsap.from(corner, {
            scale: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: corner.parentElement, start: 'top 68%', once: true },
          });
        });

        // Percurso da consulta: a linha avança com a leitura
        gsap.fromTo(
          '[data-steps-fill]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.steps-rail',
              start: 'top 58%',
              end: 'bottom 62%',
              scrub: 0.4,
            },
          },
        );

        // Selo oficial: o anel de texto gira com a rolagem
        gsap.fromTo(
          '[data-seal-ring]',
          { rotation: -50, svgOrigin: '140 140' },
          {
            rotation: 40,
            svgOrigin: '140 140',
            ease: 'none',
            scrollTrigger: {
              trigger: '.closing-band',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );

        // 3. Menopause Quote Scroll Reveal (Revelar no scroll word-by-word)
        const quoteWords = gsap.utils.toArray<HTMLElement>('[data-reveal-word]');
        if (quoteWords.length > 0) {
          gsap.fromTo(
            quoteWords,
            { opacity: 0.42 },
            {
              opacity: 1,
              stagger: 0.035,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-scroll-reveal-quote]',
                start: 'top 92%',
                end: 'top 52%',
                scrub: 0.45,
              },
            },
          );
        }

        // 4. Services Section: Stacking Cards (cards que se empilham)
        // Previous card gently scales down and dims as the next card rises over it
        const stackSlots = gsap.utils.toArray<HTMLElement>('[data-stack-slot]');
        stackSlots.forEach((slot, idx) => {
          const nextSlot = stackSlots[idx + 1];
          if (!nextSlot) return;
          const card = slot.querySelector<HTMLElement>('[data-stack-card]');
          const shade = slot.querySelector<HTMLElement>('[data-stack-shade]');
          if (!card) return;

          gsap.to(card, {
            scale: 0.94,
            ease: 'none',
            scrollTrigger: {
              trigger: nextSlot,
              start: 'top 86%',
              end: 'top 22%',
              scrub: 0.4,
            },
          });

          if (shade) {
            gsap.to(shade, {
              opacity: 0.16,
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlot,
                start: 'top 86%',
                end: 'top 22%',
                scrub: 0.4,
              },
            });
          }
        });

        // 5. About Section: Media Scale (subtle independent container & image scale)
        gsap.fromTo(
          '[data-media-scale-frame]',
          { clipPath: 'inset(6% 4% 6% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: '#sobre-a-doutora',
              start: 'top 84%',
              end: 'top 32%',
              scrub: 0.5,
            },
          },
        );

        gsap.fromTo(
          '[data-media-scale-img]',
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#sobre-a-doutora',
              start: 'top 88%',
              end: 'bottom 35%',
              scrub: 0.6,
            },
          },
        );

        // 5. Number Count-up (Contador — real 29 years of medicine)
        const counterEl = root.querySelector<HTMLElement>('[data-count-up]');
        if (counterEl) {
          const target = Number(counterEl.getAttribute('data-count-up')) || 29;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: counterEl,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              counterEl.textContent = String(Math.round(obj.val));
            },
          });
        }

        // 6. Expanding Card (Chamada final before Duotone Footer — desktop only)
        if (window.matchMedia('(min-width: 768px)').matches) {
          gsap.fromTo(
            '[data-expanding-card]',
            { clipPath: 'inset(0% 7% 0% 7%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: '.closing-band',
                start: 'top 85%',
                end: 'top 32%',
                scrub: 0.5,
              },
            },
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const showMobileBar = !heroVisible && !footerVisible;

  return (
    <div ref={rootRef} className="page-shell">
      <Header />

      <main id="conteudo-principal">
        <HeroSection heroRef={heroRef} />
        <IdentificationSection />
        <MenopauseSection />
        <ServicesSection />
        <AboutSection />
        <ConsultationSection />
        <SocialProofSection />
        <FaqSection />
        <LocationSection />
        <ClosingFooterSection footerRef={footerRef} />
      </main>

      <div
        className="mobile-sticky-bar"
        data-visible={showMobileBar}
        aria-hidden={!showMobileBar}
      >
        <ScheduleCta location="botao-fixo-mobile" />
      </div>
    </div>
  );
};

export default App;

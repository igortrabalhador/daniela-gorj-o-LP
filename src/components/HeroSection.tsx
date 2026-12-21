import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandCircularSeal, BrandMonogram } from './BrandAssets';
import { ScheduleCta } from './ScheduleCta';

interface HeroSectionProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ heroRef }) => {
  const [sealPaused, setSealPaused] = useState(false);
  const { hero } = SITE_CONFIG;

  return (
    <section id="topo" ref={heroRef} className="hero-section" aria-labelledby="hero-heading">
      <BrandMonogram className="hero-curves" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow" data-hero-fade>
            {hero.eyebrow}
          </p>

          <h1 id="hero-heading" className="hero-h1">
            <span className="hero-h1__mask">
              <span className="hero-h1__line" data-hero-mask>
                {hero.h1Line1}
              </span>
            </span>{' '}
            <span className="hero-h1__mask">
              <span className="hero-h1__line hero-h1__accent" data-hero-mask>
                {hero.h1Line2}
              </span>
            </span>
          </h1>

          <p className="hero-subtitle" data-hero-fade>
            {hero.subtitle}
          </p>

          <div className="hero-actions" data-hero-fade>
            <ScheduleCta location="hero" magnetic />
          </div>

          <ul className="hero-trust" aria-label="Credenciais médicas" data-hero-fade>
            {hero.trustBadges.map((badge, index) => (
              <li key={badge} className="hero-trust__item">
                {index > 0 && <span className="hero-trust__dot" aria-hidden="true" />}
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-media" data-hero-media>
          <div className="hero-portrait-frame">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width={hero.imageWidth}
              height={hero.imageHeight}
              fetchPriority="high"
              decoding="async"
              className="hero-portrait-img"
              data-hero-parallax
            />
          </div>

          <div className="hero-seal" data-paused={sealPaused}>
            <BrandCircularSeal className="hero-seal__svg" />
            <button
              type="button"
              className="hero-seal__btn"
              aria-label={sealPaused ? 'Retomar rotação do selo da marca' : 'Pausar rotação do selo da marca'}
              aria-pressed={sealPaused}
              onClick={() => setSealPaused((prev) => !prev)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

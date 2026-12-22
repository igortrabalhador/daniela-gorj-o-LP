import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScheduleCta } from './ScheduleCta';

interface HeroSectionProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

/**
 * Dobra 1 — Hero (Estilo Brutalist Billboard do guia de referências)
 * Nome monumental ocupando toda a largura atrás do retrato recortado centralizado,
 * seguido pelo H1 semântico, proposta, CTA único e faixa de credenciais.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ heroRef }) => {
  const { hero } = SITE_CONFIG;

  return (
    <section id="topo" ref={heroRef} className="hero-section hero-billboard" aria-labelledby="hero-heading">
      <div className="hero-billboard__stage">
        <div className="hero-billboard__backdrop" aria-hidden="true" data-billboard-text>
          <span className="hero-billboard__word hero-billboard__word--left">DANIELA</span>
          <span className="hero-billboard__word hero-billboard__word--right">GORJÃO</span>
        </div>

        <svg
          className="hero-arcs"
          viewBox="0 78 520 482"
          aria-hidden="true"
          focusable="false"
        >
          <path pathLength={1} data-hero-arc d="M70 560V340A190 190 0 0 1 450 340V560" />
          <path pathLength={1} data-hero-arc d="M36 560V340A224 224 0 0 1 484 340V560" />
          <path pathLength={1} data-hero-arc d="M2 560V340A258 258 0 0 1 518 340V560" />
        </svg>

        <div className="hero-billboard__media" data-hero-media>
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={hero.imageWidth}
            height={hero.imageHeight}
            fetchPriority="high"
            decoding="async"
            className="hero-billboard__img"
            data-hero-parallax
          />
        </div>
      </div>

      <div className="wrap hero-billboard__body">
        <h1 id="hero-heading" className="hero-billboard__h1">
          <span className="hero-h1__mask">
            <span className="hero-h1__line" data-hero-mask>
              {hero.h1Line1}{' '}
              <span className="hero-h1__accent">{hero.h1Line2}</span>
            </span>
          </span>
        </h1>

        <p className="hero-billboard__subtitle" data-hero-fade>
          {hero.subtitle}
        </p>

        <div className="hero-billboard__actions" data-hero-fade>
          <ScheduleCta location="hero" magnetic />
        </div>

        <ul className="hero-trust hero-billboard__trust" aria-label="Credenciais médicas" data-hero-fade>
          {hero.trustBadges.map((badge, index) => (
            <li key={badge} className="hero-trust__item">
              {index > 0 && <span className="hero-trust__dot" aria-hidden="true" />}
              <span>{badge}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

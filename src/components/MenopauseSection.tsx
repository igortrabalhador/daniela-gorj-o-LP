import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMonogram } from './BrandAssets';

export const MenopauseSection: React.FC = () => {
  const { menopause } = SITE_CONFIG;
  const quoteWords = menopause.quote.split(' ');

  return (
    <div className="menopause-stage">
    <section
      id="menopausa-e-coracao"
      data-theme="escuro"
      className="menopause-section"
      data-arch-reveal
      aria-labelledby="menopausa-heading"
    >
      <BrandMonogram className="menopause-curves" />

      <div className="wrap menopause-grid">
        <div>
          <h2 id="menopausa-heading" className="section-h2">
            <span>{menopause.headingLine1}</span>{' '}
            <span className="menopause-h2__upper">{menopause.headingLine2Upper}</span>
          </h2>

          <p className="section-lead">{menopause.body}</p>

          <div className="menopause-divider" aria-hidden="true" />

          <blockquote className="menopause-quote" data-scroll-reveal-quote>
            {quoteWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="menopause-quote__word" data-reveal-word>
                {word}
              </span>
            )).flatMap((el, i) => (i === 0 ? [el] : [' ', el]))}
          </blockquote>
          <p className="menopause-quote-attr">{menopause.quoteAttribution}</p>
        </div>

        <div className="menopause-media">
          <span className="photo-corner photo-corner--tr" data-corner aria-hidden="true" />
          <span className="photo-corner photo-corner--bl" data-corner aria-hidden="true" />
          <div className="menopause-media__frame">
            <img
              src={menopause.image}
              alt={menopause.imageAlt}
              width={menopause.imageWidth}
              height={menopause.imageHeight}
              loading="lazy"
              decoding="async"
              className="menopause-media__img"
            />
            <div className="menopause-media__vignette" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

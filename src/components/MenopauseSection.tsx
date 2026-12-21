import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandMonogram } from './BrandAssets';

export const MenopauseSection: React.FC = () => {
  const { menopause } = SITE_CONFIG;
  const quoteWords = menopause.quote.split(' ');

  return (
    <section
      id="menopausa-e-coracao"
      data-theme="escuro"
      className="menopause-section"
      aria-labelledby="menopausa-heading"
    >
      <BrandMonogram className="menopause-curves" />

      <div className="wrap menopause-grid">
        <div>
          <p className="eyebrow">{menopause.eyebrow}</p>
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
            ))}
          </blockquote>
          <p className="menopause-quote-attr">{menopause.quoteAttribution}</p>
        </div>

        <div className="menopause-media">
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
  );
};

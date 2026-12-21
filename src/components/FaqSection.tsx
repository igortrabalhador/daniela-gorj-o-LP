import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export const FaqSection: React.FC = () => {
  const { faq } = SITE_CONFIG;
  const [openId, setOpenId] = useState<string | null>(faq.items[0].id);

  return (
    <section id="duvidas" className="faq-section" aria-labelledby="duvidas-heading">
      <div className="wrap faq-grid">
        <div className="faq-sticky">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="duvidas-heading" className="section-h2">
            {faq.heading}
          </h2>
        </div>

        <div className="faq-list">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  id={`faq-btn-${item.id}`}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-trigger__plus" aria-hidden="true" />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  className="faq-panel"
                  data-open={isOpen}
                >
                  <div className="faq-panel__inner">
                    <p className="faq-panel__text">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

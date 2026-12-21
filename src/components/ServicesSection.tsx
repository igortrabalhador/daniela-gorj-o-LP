import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandIllustration, ServiceTopicIcon } from './BrandAssets';

/**
 * Dobra 4 — Atendimentos
 * Padrão 6. Stacking cards (cards que se empilham) do guia de referências:
 * Cada atendimento sobe sobre o anterior na rolagem com position: sticky,
 * enquanto o card anterior encolhe suavemente e escurece para o fundo via GSAP.
 */
export const ServicesSection: React.FC = () => {
  const { services } = SITE_CONFIG;

  return (
    <section
      id="atendimentos"
      className="services-section"
      aria-labelledby="atendimentos-heading"
    >
      <div className="wrap">
        <div className="services-header">
          <h2 id="atendimentos-heading" className="section-h2">
            {services.heading}
          </h2>
        </div>

        <ol className="stack-cards" aria-label="Áreas de atendimento cardiológico">
          {services.items.map((item, idx) => (
            <li
              key={item.id}
              className="stack-card-slot"
              style={{ '--stack-index': idx } as React.CSSProperties}
              data-stack-slot
            >
              <article
                className={`stack-card stack-card--${item.theme}`}
                data-stack-card
                data-stack-tilt={idx % 2 === 0 ? 'right' : 'left'}
              >
                <div className="stack-card__shade" data-stack-shade aria-hidden="true" />

                <div className="stack-card__top">
                  <span className="stack-card__icon-badge" aria-hidden="true">
                    <ServiceTopicIcon name={item.icon} size={28} />
                  </span>
                  <span className="stack-card__num" aria-hidden="true">
                    {item.number}
                  </span>
                </div>

                <div className="stack-card__grid">
                  <div className="stack-card__copy">
                    <h3 className="stack-card__title">{item.title}</h3>
                    <p className="stack-card__summary">{item.description}</p>
                    <p className="stack-card__detail">{item.detail}</p>
                  </div>

                  <div className="stack-card__visual" aria-hidden="true">
                    <div className="stack-card__art-frame">
                      <BrandIllustration
                        name={item.illustration}
                        className="stack-card__art"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandIcon, BrandIllustration } from './BrandAssets';

export const ServicesSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SITE_CONFIG.services.items[0].id);
  const { services } = SITE_CONFIG;
  const activeService =
    services.items.find((item) => item.id === activeId) ?? services.items[0];

  return (
    <section
      id="atendimentos"
      className="services-section"
      aria-labelledby="atendimentos-heading"
    >
      <div className="wrap">
        <div className="services-header">
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 id="atendimentos-heading" className="section-h2">
            {services.heading}
          </h2>
        </div>

        <div className="services-layout">
          <ul className="services-list" aria-label="Áreas de atendimento cardiológico">
            {services.items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} className="service-item" data-active={isActive}>
                  <button
                    type="button"
                    className="service-trigger"
                    aria-expanded={isActive}
                    aria-controls={`service-detail-${item.id}`}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="service-trigger__num" aria-hidden="true">
                      {item.number}
                    </span>
                    <span className="service-trigger__body">
                      <span className="service-trigger__title">{item.title}</span>
                      <span className="service-trigger__summary">{item.description}</span>
                    </span>
                    <span className="service-trigger__icon" aria-hidden="true">
                      <BrandIcon name={item.icon} size={22} />
                    </span>
                  </button>

                  {/* Mobile inline reveal so touch devices get full detail without hover */}
                  <div
                    id={`service-detail-${item.id}`}
                    className="service-mobile-panel"
                  >
                    <div className="service-mobile-panel__inner">
                      <div className="service-mobile-panel__content">
                        <BrandIllustration
                          name={item.illustration}
                          className="service-mobile-panel__art"
                        />
                        <p className="service-mobile-panel__text">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop sticky editorial stage */}
          <aside className="services-stage" aria-live="polite">
            <div className="services-stage__top">
              <span className="services-stage__index">{activeService.number}</span>
              <span className="services-stage__icon-box" aria-hidden="true">
                <BrandIcon name={activeService.icon} size={22} />
              </span>
            </div>

            <div className="services-stage__art" key={activeService.id}>
              <BrandIllustration name={activeService.illustration} />
            </div>

            <h3 className="services-stage__title">{activeService.title}</h3>
            <p className="services-stage__detail">{activeService.detail}</p>
          </aside>
        </div>
      </div>
    </section>
  );
};

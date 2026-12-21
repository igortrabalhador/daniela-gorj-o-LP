import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandIllustration } from './BrandAssets';
import { ScheduleCta } from './ScheduleCta';

export const ConsultationSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const { consultation } = SITE_CONFIG;

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) setActiveStep(idx);
          }
        }
      },
      {
        rootMargin: '-36% 0px -44% 0px',
        threshold: 0.1,
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="como-funciona-consulta"
      className="consultation-section"
      aria-labelledby="consulta-heading"
    >
      <div className="wrap consultation-grid">
        <div className="consultation-sticky">
          <p className="eyebrow">{consultation.eyebrow}</p>
          <h2 id="consulta-heading" className="section-h2">
            {consultation.heading}
          </h2>

          <div className="consultation-photo">
            <img
              src={consultation.image}
              alt={consultation.imageAlt}
              width={consultation.imageWidth}
              height={consultation.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </div>

          <p className="consultation-note">{consultation.note}</p>

          <div className="consultation-cta">
            <ScheduleCta location="como-funciona" />
          </div>
        </div>

        <ol className="steps-rail" aria-label="Etapas da primeira consulta">
          {consultation.steps.map((step, idx) => (
            <li
              key={step.number}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              data-step-index={idx}
              data-active={activeStep === idx}
              className="step-card"
              onMouseEnter={() => setActiveStep(idx)}
              onClick={() => setActiveStep(idx)}
            >
              <div className="step-card__head">
                <span className="step-card__num" aria-hidden="true">
                  {step.number}
                </span>
                <BrandIllustration
                  name={step.illustration}
                  className="step-card__art"
                />
              </div>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

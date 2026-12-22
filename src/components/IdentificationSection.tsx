import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LineIcon } from './LineIcons';
import { ScheduleCta } from './ScheduleCta';

export const IdentificationSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { identification } = SITE_CONFIG;

  return (
    <section
      id="identificacao"
      className="identification-section"
      aria-labelledby="identificacao-heading"
    >
      <div className="wrap identification-grid">
        <div className="identification-sticky">
          <h2 id="identificacao-heading" className="section-h2">
            <span className="identification-h2__upper">{identification.headingUpper}</span>{' '}
            <span className="identification-h2__lower">{identification.headingLower}</span>
          </h2>
          <p className="section-lead">{identification.body}</p>
          <div className="identification-cta">
            <ScheduleCta location="identificacao" />
          </div>
        </div>

        <ul className="signals-list" aria-label="Sinais comuns de atenção">
          {identification.signals.map((signal, idx) => {
            const isActive = activeIndex === idx;
            return (
              <li key={signal} className="signal-item">
                <button
                  type="button"
                  className="signal-row"
                  data-active={isActive}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="signal-row__num" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="signal-row__text">{signal}</span>
                  <span className="signal-row__icon" aria-hidden="true">
                    <LineIcon name={identification.signalIcons[idx]} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

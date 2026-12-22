import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ArrowOut, LineIcon } from './LineIcons';

export const LocationSection: React.FC = () => {
  const { location, clinic } = SITE_CONFIG;

  return (
    <section
      id="consultorio"
      className="location-section"
      aria-labelledby="consultorio-heading"
    >
      <div className="wrap">
        <h2 id="consultorio-heading" className="section-h2">
          {location.heading}
        </h2>

        <div className="location-grid">
          <div className="location-info">
            <div className="location-rows">
              <div className="location-row">
                <span className="location-row__icon" aria-hidden="true">
                  <LineIcon name="localizacao" />
                </span>
                <div>
                  <p className="location-row__label">Endereço</p>
                  <p className="location-row__value">{clinic.addressLine}</p>
                </div>
              </div>

              <div className="location-row">
                <span className="location-row__icon" aria-hidden="true">
                  <LineIcon name="horario" />
                </span>
                <div>
                  <p className="location-row__label">Horário</p>
                  <p className="location-row__value">{clinic.hours}</p>
                </div>
              </div>

              <div className="location-row">
                <span className="location-row__icon" aria-hidden="true">
                  <LineIcon name="chegada" />
                </span>
                <div>
                  <p className="location-row__label">Chegada</p>
                  <p className="location-row__value">{clinic.arrivalNote}</p>
                </div>
              </div>
            </div>

            <a
              href={clinic.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>Ver rota no Google Maps</span>
              <ArrowOut />
            </a>
          </div>

          <div className="location-map-frame">
            <iframe
              title="Mapa do consultório de cardiologia da Dra. Daniela Gorjão em Salvador"
              src={clinic.googleMapsEmbedUrl}
              width="640"
              height="440"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="location-map-iframe"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

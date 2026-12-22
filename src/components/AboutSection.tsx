import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LineIcon } from './LineIcons';

export const AboutSection: React.FC = () => {
  const { about, doctor } = SITE_CONFIG;

  return (
    <section
      id="sobre-a-doutora"
      className="about-section"
      aria-labelledby="sobre-heading"
    >
      <div className="wrap about-grid">
        <div className="about-media-wrap">
          <span className="photo-corner photo-corner--tl" data-corner aria-hidden="true" />
          <span className="photo-corner photo-corner--br" data-corner aria-hidden="true" />
          <div className="about-media-frame" data-media-scale-frame>
            <img
              src={about.image}
              alt={about.imageAlt}
              width={about.imageWidth}
              height={about.imageHeight}
              loading="lazy"
              decoding="async"
              className="about-media-img"
              data-media-scale-img
            />
          </div>
        </div>

        <div>
          <h2 id="sobre-heading" className="section-h2">
            {about.heading}
          </h2>

          <div className="about-stat-bar">
            <span
              className="about-stat-num"
              data-count-up={doctor.yearsExperience}
              aria-label={`${doctor.yearsExperience} anos`}
            >
              {doctor.yearsExperience}
            </span>
            <span className="about-stat-label">
              anos de medicina dedicados à prevenção e ao cuidado próximo do coração da mulher.
            </span>
          </div>

          <p className="section-lead">{about.body}</p>

          <ul className="about-credentials" aria-label="Formação acadêmica e titulação">
            {about.credentials.map((cred) => (
              <li key={cred.label} className="about-credential-row">
                <LineIcon name={cred.icon} className="about-credential-row__icon" />
                <span className="about-credential-row__label">{cred.label}</span>
                <span className="about-credential-row__value">{cred.value}</span>
              </li>
            ))}
          </ul>

          <div className="doctor-plaque">
            <p className="doctor-plaque__name">{doctor.fullName}</p>
            <p className="doctor-plaque__crm">
              {doctor.role} · {doctor.crm} · {doctor.rqeFull}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

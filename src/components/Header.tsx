import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScheduleCta } from './ScheduleCta';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="wrap site-header__inner">
        <a href="#topo" className="brand-lockup" aria-label="Dra. Daniela Gorjão, início da página">
          <img
            src="./logos/logo-horizontal-borgonha.svg"
            alt="Dra. Daniela Gorjão · Cardiologia"
            width={206}
            height={39}
            decoding="async"
            className="brand-logo-img"
          />
        </a>

        <nav aria-label="Ação principal">
          <ScheduleCta
            location="header"
            compact
            label={SITE_CONFIG.contact.headerCtaLabel}
          />
        </nav>
      </div>
    </header>
  );
};

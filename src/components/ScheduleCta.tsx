import React, { useRef } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl, trackCtaClick } from '../utils/tracking';
import { BrandIcon } from './BrandAssets';

interface ScheduleCtaProps {
  location: string;
  variant?: 'dark' | 'light' | 'outline-dark';
  compact?: boolean;
  label?: string;
  magnetic?: boolean;
  className?: string;
}

export const ScheduleCta: React.FC<ScheduleCtaProps> = ({
  location,
  variant = 'dark',
  compact = false,
  label,
  magnetic = false,
  className = '',
}) => {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (!magnetic || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = btnRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    // Direct style mutation avoids React re-render per pointer frame
    el.style.transform = `translate3d(${(relX * 8).toFixed(1)}px, ${(relY * 5).toFixed(1)}px, 0)`;
    inner.style.transform = `translate3d(${(relX * 5).toFixed(1)}px, ${(relY * 3).toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (!magnetic) return;
    if (btnRef.current) btnRef.current.style.transform = '';
    if (innerRef.current) innerRef.current.style.transform = '';
  };

  const variantClass =
    variant === 'light'
      ? 'cta-btn--light'
      : variant === 'outline-dark'
        ? 'cta-btn--outline-dark'
        : '';
  const compactClass = compact ? 'cta-btn--compact' : '';
  const buttonText = label ?? SITE_CONFIG.contact.ctaLabel;

  return (
    <a
      ref={btnRef}
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`cta-btn ${variantClass} ${compactClass} ${className}`.trim()}
      data-cta-location={location}
      onClick={() => trackCtaClick(location)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span ref={innerRef} className="cta-btn__label">
        <BrandIcon name="whatsapp" size={compact ? 17 : 19} />
        <span>{buttonText}</span>
      </span>
    </a>
  );
};

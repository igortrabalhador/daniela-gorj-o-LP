import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandIcon, BrandMonogram } from './BrandAssets';
import { ScheduleCta } from './ScheduleCta';

interface ClosingFooterProps {
  footerRef: React.RefObject<HTMLDivElement | null>;
}

export const ClosingFooterSection: React.FC<ClosingFooterProps> = ({ footerRef }) => {
  const [lgpdOpen, setLgpdOpen] = useState(false);
  const { closingCta, footer, doctor } = SITE_CONFIG;

  useEffect(() => {
    if (!lgpdOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLgpdOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lgpdOpen]);

  return (
    <div ref={footerRef}>
      {/* Expanding Card Closing Invitation (Reference PDF p. 60) */}
      <section className="closing-band" aria-labelledby="closing-cta-heading">
        <div className="expanding-card-wrap">
          <div className="expanding-card" data-theme="escuro" data-expanding-card>
            <div className="expanding-card__inner">
              <p className="eyebrow">{closingCta.eyebrow}</p>
              <h2 id="closing-cta-heading" className="expanding-card__h2">
                {closingCta.headingLine1}{' '}
                <span className="expanding-card__h2-accent">{closingCta.headingLine2}</span>
              </h2>
              <p className="expanding-card__body">{closingCta.body}</p>
              <ScheduleCta location="rodape-chamada" variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* Duotone Footer (Reference PDF p. 48) */}
      <footer className="site-footer" data-theme="escuro">
        {/* SVG Duotone Color Matrix: shadows -> Borgonha #401C1C, highlights -> Champagne #E3AE8F */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          <defs>
            <filter id="dg-duotone-filter" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="
                  0.64 0 0 0 0.25
                  0.57 0 0 0 0.11
                  0.45 0 0 0 0.11
                  0    0 0 1 0
                "
              />
            </filter>
          </defs>
        </svg>

        <div className="wrap footer-top">
          <div>
            <div className="footer-brand">
              <BrandMonogram className="footer-brand__mono" />
              <div>
                <p className="footer-brand__name">{doctor.displayName}</p>
                <p className="footer-brand__sub">{doctor.descriptor}</p>
              </div>
            </div>

            <div className="footer-responsible">
              <p className="footer-responsible__label">{footer.responsibleLabel}</p>
              <p className="footer-responsible__value">{footer.responsibleValue}</p>
            </div>
          </div>

          <div className="footer-links-col">
            <a
              href={doctor.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <BrandIcon name="instagram" size={18} />
              <span>Instagram {doctor.instagramHandle}</span>
            </a>

            <a
              href={doctor.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              <BrandIcon name="localizacao" size={18} />
              <span>Google Meu Negócio</span>
            </a>

            <button
              type="button"
              className="footer-link"
              onClick={() => setLgpdOpen(true)}
            >
              <BrandIcon name="prevencao" size={18} />
              <span>Política de privacidade (LGPD)</span>
            </button>

            <div className="footer-disclaimer">
              <p style={{ margin: 0 }}>{footer.disclaimer}</p>
              <p className="footer-credit">{footer.photoCredit}</p>
            </div>
          </div>
        </div>

        <div className="footer-duotone-band">
          <img
            src={footer.duotoneImage}
            alt=""
            width={1400}
            height={2100}
            loading="lazy"
            decoding="async"
            className="footer-duotone-band__img"
          />
          <div className="footer-duotone-band__fade" aria-hidden="true" />
          <div className="footer-duotone-band__mark">
            <div className="wrap footer-duotone-band__inner">
              <span>{doctor.displayName} · Cardiologia Clínica e Preventiva</span>
              <span>Salvador, BA</span>
            </div>
          </div>
        </div>
      </footer>

      {lgpdOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lgpd-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLgpdOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h3 id="lgpd-modal-title" className="modal-title">
                Política de Privacidade (LGPD)
              </h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Fechar política de privacidade"
                onClick={() => setLgpdOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>
                Esta página tem finalidade exclusivamente informativa sobre o atendimento
                cardiológico prestado pela <strong>{doctor.fullName}</strong> ({doctor.crm} ·{' '}
                {doctor.rqeFull}) em Salvador, BA.
              </p>
              <p>
                <strong>Coleta de dados:</strong> este site não armazena prontuários nem dados
                clínicos. Ao clicar em &quot;Agendar consulta&quot;, você é direcionada ao
                WhatsApp oficial da equipe de atendimento para solicitação voluntária de
                agendamento.
              </p>
              <p>
                <strong>Cookies e mensuração:</strong> métricas agregadas de navegação e cliques
                em agendamento podem ser utilizadas exclusivamente para avaliar o desempenho das
                campanhas informativas, em conformidade com a Lei Geral de Proteção de Dados (Lei
                nº 13.709/2018).
              </p>
              <p>
                <strong>Direitos da titular:</strong> você pode solicitar confirmação, correção ou
                exclusão de dados compartilhados durante o contato diretamente pelos canais
                oficiais de atendimento.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

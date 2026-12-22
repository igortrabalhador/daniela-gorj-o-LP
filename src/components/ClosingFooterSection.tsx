import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BrandCircularSeal, BrandIcon, BrandPattern } from './BrandAssets';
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
            <BrandPattern className="expanding-card__pattern" />
            <div className="wrap expanding-card__inner">
              <div className="expanding-card__copy">
              <h2 id="closing-cta-heading" className="expanding-card__h2">
                {closingCta.headingLine1}{' '}
                <span className="expanding-card__h2-accent">{closingCta.headingLine2}</span>
              </h2>
              <p className="expanding-card__body">{closingCta.body}</p>
              <ScheduleCta location="rodape-chamada" variant="light" />
              </div>
              <BrandCircularSeal className="expanding-card__seal" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer" data-theme="escuro">
        <div className="wrap footer-top">
          <div>
            <div className="footer-brand">
              <img
                src="./logos/logo-horizontal-champagne.svg"
                alt="Dra. Daniela Gorjão · Cardiologia"
                width={254}
                height={48}
                loading="lazy"
                decoding="async"
                className="footer-logo-img footer-logo-img--desktop"
              />
              <img
                src="./logos/logo-vertical-champagne.svg"
                alt="Dra. Daniela Gorjão · Cardiologia"
                width={178}
                height={96}
                loading="lazy"
                decoding="async"
                className="footer-logo-img footer-logo-img--mobile"
              />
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
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="wrap footer-bottom__inner">
            <span>{doctor.displayName} · Cardiologia Clínica e Preventiva</span>
            <span>Salvador, BA</span>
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

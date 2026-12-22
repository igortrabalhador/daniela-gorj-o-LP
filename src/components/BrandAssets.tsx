import React from 'react';

const MONO_PATHS = [
  'M348.63,264.82c-.25.77-.53,1.55-.83,2.32q-7.06,18.95-23.57,35.48l-36.94,36.94-22.25-22.25q-14.87-1.1-29.94-6.65-22.23-8.13-39.24-25.13-15.55-15.55-22-34.63-4.82-14.28-4.65-29.44l-16.58-16.58L30.87,83.11l36.18-36.21q16.29-16.26,35.48-23.31t39.62-5.35,40.82,12.15c5.52,2.83,25.94,21.09,49.06,42.61,6.6,6.15,13.42,12.55,20.18,18.96,7.02-7.37,13.6-14.25,19.18-20.05-6.86-6.38-13.78-12.77-20.48-18.88-23.77-21.7-44.94-40.07-51.07-42.69Q177.37.76,153.8,1.23q-23.57.48-47.01,11.3-23.45,10.82-44.82,32.2L0,106.68l2.42,2.43,14.83-.24,154.8,154.78,48.19,48.2q6.59,3.99,12.56,6.95,8.24,4.14,15.05,7.79,6.8,3.64,12.88,9.72,6.8,6.8,8.63,13.24,1.8,6.45.35,11.79l1.4,1.67,55.78-55.78q17.45-17.44,27.87-36.28L348.63,264.82Z',
  'M476.63,84.69q-10.7-22.09-31.1-42.52-20.67-20.66-44.11-31.22T354.05.01t-47.03,9.6-43.48,30.37c-2.34,2.35-6.82,6.96-12.63,13.05-5.36,5.6-11.87,12.48-18.88,19.97-28.66,30.63-66.07,71.9-70.31,81.93q-9.61,22.71-9.22,46.16c.02,1.27.06,2.53.13,3.79q1.07,21.52,10.79,42.87c2.48,5.42,5.34,10.72,8.63,15.9q9.11,14.46,22.35,27.7,11.18,11.17,20.66,17.26c1.75,1.13,3.49,2.21,5.18,3.24q6.59,3.99,12.56,6.95,8.24,4.14,15.05,7.79,6.8,3.64,12.88,9.72,6.8,6.8,8.63,13.24,1.8,6.45.35,11.79l1.4,1.67,83.65-92.06-6.13-6.13-65.3-65.3-2.44,2.42,56.86,56.87-58.56,58.53q-7.06.48-14.15-.03-14.87-1.1-29.94-6.65-22.23-8.13-39.24-25.13-15.55-15.55-22-34.63-4.82-14.28-4.65-29.44.03-5.09.65-10.29,2.43-20.64,13.72-41.91c4.81-9.04,40.25-47.36,68.63-77.3,7.02-7.37,13.6-14.25,19.18-20.05,7.23-7.5,12.81-13.2,15.47-15.88q18.72-18.72,38.63-29.15,19.93-10.47,39.36-12.66,19.43-2.16,37.55,4.02,18.1,6.18,32.68,20.78,10.67,10.67,17.74,24.04,7.04,13.37,10.33,27.84c2.17,9.63,3.03,19.55,2.54,29.76s-2.34,20.16-5.58,29.88l26-26Q487.32,106.8,476.63,84.69Z',
];

export const BrandMonogram: React.FC<{ className?: string; ariaHidden?: boolean }> = ({
  className,
  ariaHidden = true,
}) => (
  <svg
    viewBox="0 0 486.23 363.01"
    fill="currentColor"
    className={className}
    aria-hidden={ariaHidden}
    focusable="false"
  >
    <path d={MONO_PATHS[0]} />
    <path d={MONO_PATHS[1]} />
  </svg>
);

export const BrandCircularSeal: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 280 280"
    className={className}
    role="img"
    aria-label="Selo circular Dra. Daniela Gorjão Cardiologia"
  >
    <defs>
      <path id="dg-seal-top" d="M 38,140 A 102,102 0 1,1 242,140" />
      <path id="dg-seal-bottom" d="M 29,140 A 111,111 0 1,0 251,140" />
    </defs>
    <g
      data-seal-ring
      fill="var(--seal-text, var(--carmim))"
      fontFamily="Montserrat, sans-serif"
      fontWeight="500"
    >
      <text fontSize="11.2" letterSpacing="4.2">
        <textPath href="#dg-seal-top" startOffset="50%" textAnchor="middle">
          DRA. DANIELA GORJÃO
        </textPath>
      </text>
      <text fontSize="10.8" letterSpacing="5.2">
        <textPath href="#dg-seal-bottom" startOffset="50%" textAnchor="middle">
          CARDIOLOGIA
        </textPath>
      </text>
      <circle cx="34" cy="140" r="2.2" />
      <circle cx="246" cy="140" r="2.2" />
    </g>
    <g transform="translate(81, 96) scale(0.242)" fill="var(--seal-mono, var(--borgonha))">
      <path d={MONO_PATHS[0]} />
      <path d={MONO_PATHS[1]} />
    </g>
  </svg>
);

export type BrandIconName =
  | 'cardiologia'
  | 'whatsapp'
  | 'telefone'
  | 'site'
  | 'instagram'
  | 'clinica'
  | 'prevencao'
  | 'horario'
  | 'agenda'
  | 'email'
  | 'localizacao'
  | 'consulta'
  | 'sobre'
  | 'exames'
  | 'pressao'
  | 'colesterol';

const ICON_ELEMENTS: Record<BrandIconName, React.ReactNode> = {
  cardiologia: (
    <path d="M16 26.2S5.2 19.6 5.2 11.8a5.8 5.8 0 0 1 10.8-3 5.8 5.8 0 0 1 10.8 3c0 7.8-10.8 14.4-10.8 14.4Z" />
  ),
  whatsapp: (
    <path
      transform="translate(4 4)"
      fill="currentColor"
      stroke="none"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
    />
  ),
  telefone: (
    <path d="M8.5 5.5h4.2l1.8 4.8-2.4 2a15.2 15.2 0 0 0 7.6 7.6l2-2.4 4.8 1.8v4.2a2.2 2.2 0 0 1-2.4 2.2C13.8 24.8 7.2 18.2 6.3 7.9A2.2 2.2 0 0 1 8.5 5.5Z" />
  ),
  site: (
    <>
      <circle cx="16" cy="16" r="11.5" />
      <ellipse cx="16" cy="16" rx="5.2" ry="11.5" />
      <path d="M4.8 16h22.4M6.8 10.5h18.4M6.8 21.5h18.4" />
    </>
  ),
  instagram: (
    <>
      <rect x="4.5" y="4.5" width="23" height="23" rx="6.5" />
      <circle cx="16" cy="16" r="5.4" />
      <circle cx="22.4" cy="9.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  clinica: (
    <path d="M6.5 27.5V10.5L16 5l9.5 5.5v17M4.5 27.5h23M16 11v5M13.5 13.5h5M13 27.5v-6.5h6v6.5" />
  ),
  prevencao: (
    <>
      <path d="M16 4.5l10 4.2v7.2c0 6.2-4.2 10.3-10 12.1-5.8-1.8-10-5.9-10-12.1V8.7l10-4.2Z" />
      <path d="M11.2 16h2.8l1.6-3.4 2 6.8 1.5-3.4h2.2" />
    </>
  ),
  horario: (
    <>
      <circle cx="16" cy="16" r="11.5" />
      <path d="M16 9.5v6.8l4.5 2.7" />
    </>
  ),
  agenda: (
    <>
      <rect x="4.5" y="7" width="23" height="20" rx="2.2" />
      <path d="M4.5 13h23M10.5 4.5v5M21.5 4.5v5" />
      <circle cx="16" cy="19.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  email: (
    <>
      <rect x="4" y="7" width="24" height="18" rx="2" />
      <path d="M4.8 8.2L16 17.2L27.2 8.2" />
    </>
  ),
  localizacao: (
    <>
      <path d="M16 27.5s8.5-7.4 8.5-14a8.5 8.5 0 1 0-17 0c0 6.6 8.5 14 8.5 14Z" />
      <circle cx="16" cy="13.5" r="3" />
    </>
  ),
  consulta: (
    <>
      <rect x="6.5" y="4.5" width="19" height="23" rx="2" />
      <path d="M11 11.5h10M11 16h10M11 20.5h6.5" />
    </>
  ),
  sobre: (
    <>
      <circle cx="16" cy="11.2" r="4.2" />
      <path d="M8.5 25.5c1.2-4.4 4.1-6.5 7.5-6.5s6.3 2.1 7.5 6.5" />
    </>
  ),
  exames: <path d="M5 17h5l2.6-6.5 4.2 12 3.1-8.5 2.1 3H27" />,
  pressao: (
    <>
      <path d="M5.5 21a10.5 10.5 0 0 1 21 0" />
      <path d="M16 21l5-6.5" />
      <circle cx="16" cy="21" r="1.4" />
      <path d="M8.6 16.2l1.4 1M23.4 16.2l-1.4 1M16 10.5v1.6" />
    </>
  ),
  colesterol: (
    <>
      <circle cx="16" cy="16" r="10.5" />
      <circle cx="16" cy="16" r="6.5" />
      <path d="M10.4 12.2a6.5 6.5 0 0 0 0 7.6" strokeWidth="2.4" />
    </>
  ),
};

export const BrandIcon: React.FC<{
  name: BrandIconName;
  size?: number;
  className?: string;
}> = ({ name, size = 22, className }) => (
  <svg
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    {ICON_ELEMENTS[name]}
  </svg>
);

/** Padrão oficial de monogramas: só sobre Borgonha, tom sobre tom. */
export const BrandPattern: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} aria-hidden="true" focusable="false">
    <defs>
      <pattern id="dg-monogramas" width="168" height="150" patternUnits="userSpaceOnUse">
        <g fill="currentColor">
          <g transform="translate(14 12) scale(0.115)">
            <path d={MONO_PATHS[0]} />
            <path d={MONO_PATHS[1]} />
          </g>
          <g transform="translate(98 87) scale(0.115)">
            <path d={MONO_PATHS[0]} />
            <path d={MONO_PATHS[1]} />
          </g>
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dg-monogramas)" />
  </svg>
);

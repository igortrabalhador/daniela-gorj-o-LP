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
    <>
      <path d="M16 4.5A11.4 11.4 0 0 1 25.9 21.6L27.2 27.2L21.4 25.9A11.4 11.4 0 1 1 16 4.5Z" />
      <path d="M12.2 11.7c.4-.5.9-.5 1.3-.1l1.2 1.5c.3.4.3.9-.1 1.3l-.6.6c.8 1.5 2 2.7 3.5 3.5l.6-.6c.4-.4.9-.4 1.3-.1l1.5 1.2c.4.4.4.9-.1 1.3-.9.9-2.4 1.1-3.8.4-2.5-1.2-4.6-3.3-5.8-5.8-.7-1.4-.5-2.9.4-3.8Z" />
    </>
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

export type ServiceTopicIconName =
  | 'prevencao'
  | 'menopausa'
  | 'hormonal'
  | 'pressao'
  | 'metabolismo'
  | 'preop';

/**
 * 6 minimalist, geometrically unified icons for the cardiology care topics.
 * Uniform 48x48 grid, consistent 1.6px round strokes, zero visual clutter,
 * and instant semantic clarity for each clinical topic.
 */
export const ServiceTopicIcon: React.FC<{
  name: ServiceTopicIconName;
  size?: number;
  className?: string;
}> = ({ name, size = 56, className }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    {/* 01 · Prevenção e check-up cardiológico: Estetoscópio minimalista */}
    {name === 'prevencao' && (
      <>
        <circle
          cx="35"
          cy="25"
          r="5"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.2"
          stroke="none"
        />
        <path d="M13 10V20C13 24.4 16.6 28 21 28C25.4 28 29 24.4 29 20V10" />
        <path d="M11 10H15M27 10H31" />
        <path d="M21 28V32C21 35.9 24.1 39 28 39C31.9 39 35 35.9 35 32V28" />
        <circle cx="35" cy="25" r="3" />
      </>
    )}

    {/* 02 · Coração na menopausa: Coração + símbolo feminino minimalista */}
    {name === 'menopausa' && (
      <>
        <path
          d="M24 28.5C24 28.5 13 21.8 13 14.8A5.8 5.8 0 0 1 24 12.2A5.8 5.8 0 0 1 35 14.8C35 21.8 24 28.5 24 28.5Z"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.18"
        />
        <path d="M24 28.5V40" />
        <path d="M19.5 34.5H28.5" />
      </>
    )}

    {/* 03 · Avaliação antes da reposição hormonal: Balança de equilíbrio minimalista */}
    {name === 'hormonal' && (
      <>
        <path d="M24 11V37" />
        <path d="M16 37H32" />
        <path d="M12 16H36" />
        <path
          d="M12 16L8.5 25.5H15.5L12 16Z"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.16"
        />
        <path d="M8.5 25.5C8.5 27.4 10.1 29 12 29C13.9 29 15.5 27.4 15.5 25.5" />
        <path
          d="M36 16L32.5 25.5H39.5L36 16Z"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.16"
        />
        <path d="M32.5 25.5C32.5 27.4 34.1 29 36 29C37.9 29 39.5 27.4 39.5 25.5" />
      </>
    )}

    {/* 04 · Pressão alta: Mostrador de pressão arterial minimalista */}
    {name === 'pressao' && (
      <>
        <path
          d="M10 31A14 14 0 1 1 38 31Z"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.16"
          stroke="none"
        />
        <path d="M10 31A14 14 0 1 1 38 31" />
        <path d="M24 31L31.5 22.5" />
        <circle cx="24" cy="31" r="2.4" fill="currentColor" stroke="none" />
        <path d="M24 17V20M13.5 22.5L15.8 24.2M34.5 22.5L32.2 24.2" />
        <path d="M13 35H35" />
      </>
    )}

    {/* 05 · Colesterol e diabetes: Gota de exame metabólico com nível equilibrado */}
    {name === 'metabolismo' && (
      <>
        <path
          d="M24 9C24 9 12.5 21.5 12.5 29C12.5 35.4 17.6 40 24 40C30.4 40 35.5 35.4 35.5 29C35.5 21.5 24 9 24 9Z"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.16"
        />
        <path d="M16.5 29.5H20.5L22.5 25.5L25.5 33L27.5 29.5H31.5" />
      </>
    )}

    {/* 06 · Avaliação pré-operatória: Prancheta de liberação médica com check */}
    {name === 'preop' && (
      <>
        <rect
          x="12"
          y="11"
          width="24"
          height="28"
          rx="3"
          fill="var(--icon-accent, currentColor)"
          fillOpacity="0.15"
        />
        <path d="M19 11V9.5A2.5 2.5 0 0 1 21.5 7H26.5A2.5 2.5 0 0 1 29 9.5V11" />
        <path d="M18 19H30" />
        <path d="M18 24H25" />
        <path d="M18.5 31.5L21.5 34.5L28.5 27.5" />
      </>
    )}
  </svg>
);

export type BrandIllustrationName =
  | 'coracao-circulacao'
  | 'vaso-pressao'
  | 'medidor-pressao'
  | 'ritmo-arco'
  | 'prancheta-checklist'
  | 'caminho-s';

export const BrandIllustration: React.FC<{
  name: BrandIllustrationName;
  className?: string;
}> = ({ name, className }) => {
  const stroke1 = 'var(--cor-ilustracao-1, #7F3738)';
  const stroke2 = 'var(--cor-ilustracao-2, #E3AE8F)';
  const stroke3 = 'var(--cor-ilustracao-3, #401C1C)';
  const bgFill = 'var(--ctx-fundo, #F4ECE5)';

  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {name === 'coracao-circulacao' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="352" cy="126" r="40" fill={stroke2} stroke="none" opacity="0.5" />
          <path
            stroke={stroke1}
            d="M240 382 L116 244 C92 214 94 160 130 130 C168 98 222 108 240 148 C260 106 318 96 354 128 C392 162 384 222 354 254 Z"
          />
          <path
            stroke={stroke3}
            opacity="0.6"
            d="M240 346 L142 236 C126 216 128 182 150 164"
          />
          <path stroke={stroke2} d="M84.0 345.5 A184 184 0 1 1 326.4 410.5" />
          <path stroke={stroke2} d="M349.0 414.7 L326.4 410.5 L335.5 389.3" />
        </g>
      )}
      {name === 'vaso-pressao' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path
            fill={stroke2}
            stroke="none"
            opacity="0.7"
            d="M392 168 A26 72 0 0 1 392 312 A14 56 0 0 0 392 184 Z"
          />
          <path stroke={stroke1} d="M56 168 H392 M56 312 H392" />
          <ellipse stroke={stroke1} cx="392" cy="240" rx="26" ry="72" />
          <path stroke={stroke3} opacity="0.55" d="M56 186 H384 M56 294 H384" />
          <path stroke={stroke1} d="M96 240 H316 M300 226 L318 240 L300 254" />
          <path
            stroke={stroke2}
            d="M140 220 V196 M130 206 L140 194 L150 206 M220 220 V196 M210 206 L220 194 L230 206 M300 220 V196 M290 206 L300 194 L310 206"
          />
          <path
            stroke={stroke2}
            d="M140 260 V284 M130 274 L140 286 L150 274 M220 260 V284 M210 274 L220 286 L230 274 M300 260 V284 M290 274 L300 286 L310 274"
          />
          <path stroke={stroke1} d="M56 168 C40 196 40 284 56 312" />
        </g>
      )}
      {name === 'medidor-pressao' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="152" y="236" width="104" height="96" rx="14" fill={stroke2} stroke="none" opacity="0.55" />
          <path
            stroke={stroke3}
            d="M36 250 C80 244 120 244 160 246 M36 318 C80 322 120 322 160 320 M248 246 C270 246 290 250 310 256 M248 320 C268 322 286 318 300 312"
          />
          <rect stroke={stroke1} x="150" y="230" width="108" height="108" rx="14" />
          <path stroke={stroke1} d="M204 338 C204 398 258 420 300 396" />
          <rect stroke={stroke1} x="300" y="300" width="140" height="132" rx="20" />
          <rect stroke={stroke3} x="322" y="322" width="96" height="46" rx="6" />
          <path stroke={stroke2} d="M336 346 H352 L360 334 L370 358 L378 346 H404" />
          <circle stroke={stroke1} cx="370" cy="400" r="12" />
        </g>
      )}
      {name === 'ritmo-arco' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="44" cy="300" r="9" fill={stroke2} stroke="none" />
          <path
            stroke={stroke2}
            opacity="0.9"
            d="M120 186 C136 122 196 72 262 72 C344 72 404 136 404 214"
          />
          <path
            stroke={stroke1}
            d="M44 300 H150 L170 300 L186 244 L206 352 L222 276 L236 300 H272 C334 300 376 262 376 206 C376 140 324 100 262 100 C200 100 154 140 144 194"
          />
          <path stroke={stroke1} d="M144 194 L184 194" />
          <circle cx="184" cy="194" r="7" fill={stroke2} stroke="none" />
        </g>
      )}
      {name === 'prancheta-checklist' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <rect stroke={stroke1} x="122" y="88" width="236" height="336" rx="18" />
          <rect stroke={stroke3} x="196" y="68" width="88" height="40" rx="12" />
          <circle cx="180" cy="186" r="17" fill={stroke2} stroke="none" />
          <circle cx="180" cy="266" r="17" fill={stroke2} stroke="none" />
          <circle stroke={stroke1} cx="180" cy="186" r="17" />
          <circle stroke={stroke1} cx="180" cy="266" r="17" />
          <circle stroke={stroke1} cx="180" cy="346" r="17" />
          <path
            stroke={stroke1}
            d="M171 186 L178 194 L191 178 M171 266 L178 274 L191 258"
          />
          <path
            stroke={stroke3}
            d="M218 180 H316 M218 198 H284 M218 260 H316 M218 278 H272 M218 340 H316 M218 358 H290"
          />
        </g>
      )}
      {name === 'caminho-s' && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <path
            stroke={stroke1}
            d="M64 108 H330 C402 108 402 240 330 240 H150 C78 240 78 372 150 372 H352"
          />
          <circle cx="64" cy="108" r="14" fill={stroke2} stroke="none" />
          <circle cx="230" cy="108" r="13" fill={bgFill} stroke={stroke3} />
          <circle cx="250" cy="240" r="13" fill={bgFill} stroke={stroke3} />
          <circle cx="210" cy="372" r="13" fill={bgFill} stroke={stroke3} />
          <path
            stroke={stroke1}
            d="M392 398 L372 376 C364 366 366 352 376 348 C384 345 390 350 392 356 C394 350 400 345 408 348 C418 352 420 366 412 376 Z"
          />
        </g>
      )}
    </svg>
  );
};

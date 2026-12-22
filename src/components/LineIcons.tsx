import React, { useEffect, useRef } from 'react';

/**
 * Família única de ícones e ilustrações da página.
 *
 * Linguagem (a mesma do design system): traço com pontas arredondadas em uma cor,
 * detalhe em uma segunda cor e uma forma chapada deslocada, como impressão em duas tintas.
 * As cores vêm de --ico-traco, --ico-detalhe e --ico-tinta, definidas pelo contexto.
 * O traço se desenha uma vez, quando o ícone entra na tela (ou quando `active` liga).
 */

const HEART_96 =
  'M0 14C0 14-15 5-15-5.5C-15-10.5-11.2-14-7-14C-4-14-1.2-12.4 0-10C1.2-12.4 4-14 7-14C11.2-14 15-10.5 15-5.5C15 5 0 14 0 14Z';

type ShapeProps = { d: string; detail?: boolean; at?: [number, number]; scale?: number };

/** Traço desenhável: pathLength normalizado para a animação de contorno. */
const S: React.FC<ShapeProps> = ({ d, detail = false, at, scale = 1 }) => (
  <path
    d={d}
    pathLength={1}
    className={detail ? 'ico-s ico-s--detail' : 'ico-s'}
    transform={at ? `translate(${at[0]} ${at[1]}) scale(${scale})` : undefined}
    style={scale !== 1 ? { strokeWidth: `calc(var(--ico-peso) / ${scale})` } : undefined}
  />
);

/** Forma chapada da segunda tinta. */
const F: React.FC<ShapeProps> = ({ d, at, scale = 1 }) => (
  <path
    d={d}
    className="ico-f"
    transform={at ? `translate(${at[0]} ${at[1]}) scale(${scale})` : undefined}
  />
);

const circle = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx} ${cy + r}A${r} ${r} 0 1 1 ${cx} ${cy - r}Z`;

/* ---------- Ilustrações dos atendimentos (quadro 120) ---------- */

const ART = {
  // Estetoscópio cuja campânula é um coração
  prevencao: (
    <>
      <F d={HEART_96} at={[95, 55]} scale={1.15} />
      <S d="M32 18V40A20 20 0 0 0 72 40V18" />
      <S d="M32 18H39M72 18H65" />
      <S d="M52 60V79A20 20 0 0 0 92 79V67" />
      <S d={HEART_96} at={[92, 52]} scale={1.08} detail />
    </>
  ),
  // Coração no centro do ciclo, com as três fases ao redor
  menopausa: (
    <>
      <F d={HEART_96} at={[63, 64]} scale={1.3} />
      <S d={HEART_96} at={[60, 61]} scale={1.3} />
      <S d="M70.4 21.400A40 40 0 0 1 98.600 70.400" />
      <S d="M88.300 88.300A40 40 0 0 1 31.700 88.300" />
      <S d="M21.400 70.400A40 40 0 0 1 49.600 21.400" />
      <F d={circle(60, 20, 7.5)} />
      <S d={circle(60, 20, 7.5)} detail />
      <F d="M94.600 72.500A7.500 7.500 0 0 1 94.600 87.500Z" />
      <S d={circle(94.6, 80, 7.5)} detail />
      <S d={circle(25.4, 80, 7.5)} detail />
    </>
  ),
  // Coração e hormônio em equilíbrio
  hormonal: (
    <>
      <F d="M99 53L111.1 60V74L99 81L86.9 74V60Z" />
      <F d={HEART_96} at={[27, 69]} />
      <S d="M60 32V98M44 98H76" />
      <S d="M24 38H96" />
      <S d={circle(60, 27, 5)} detail />
      <S d="M24 38V54M96 38V50" />
      <S d={HEART_96} at={[24, 66]} />
      <S d="M96 50L108.1 57V71L96 78L83.9 71V57Z" />
      <S d="M96 57.5L101.6 60.8V67.2" detail />
    </>
  ),
  // Manômetro com a pera do aparelho de pressão
  pressao: (
    <>
      <F d={circle(58, 52, 32)} />
      <S d={circle(54, 48, 32)} />
      <S d="M54 23V28M36.3 30.3L39.8 33.8M29 48H34M79 48H74M71.7 30.3L68.2 33.8" detail />
      <S d="M54 48L64.5 35.5" />
      <S d={circle(54, 48, 3.2)} />
      <S d="M42 62H66" detail />
      <S d="M54 80V88A11 11 0 0 0 65 99H74" />
      <S d="M74 99C74 92 81 89 89 89C97 89 103 93 103 99C103 105 97 109 89 109C81 109 74 106 74 99Z" />
    </>
  ),
  // Gota com nível medido
  metabolismo: (
    <>
      <F d="M34 77C41 71 48 71 56 76C66 82 77 82 93 75A30 30 0 0 1 34 77Z" />
      <S d="M60 15C60 15 30 48 30 71A30 30 0 0 0 90 71C90 48 60 15 60 15Z" />
      <S d="M30.5 74C38 68 46 68 54 73C64 79 75 79 89.5 73" detail />
      <S d={circle(52, 86, 3.4)} detail />
      <S d={circle(68, 88, 4.6)} detail />
      <S d="M103 42V84M99 42H107M99 56H104M99 70H104M99 84H107" />
    </>
  ),
  // Prancheta com coração liberado
  preop: (
    <>
      <F d="M35 27H95V107H35Z" />
      <S d="M46 22H34A4 4 0 0 0 30 26V98A4 4 0 0 0 34 102H86A4 4 0 0 0 90 98V26A4 4 0 0 0 86 22H74" />
      <S d="M46 17H53A7 7 0 0 1 67 17H74V28H46Z" />
      <S d={HEART_96} at={[60, 53]} />
      <S d="M43 80H60M43 90H54" />
      <S d="M66 84L71.5 89.5L81 78" detail />
    </>
  ),
} as const;

/* ---------- Ícones de apoio (quadro 64) ---------- */

const ICON = {
  pressao: (
    <>
      <F d={circle(34, 29, 18)} />
      <S d={circle(31, 26, 18)} />
      <S d="M31 13V16M18 26H21M44 26H41" detail />
      <S d="M31 26L37.5 18.5" />
      <S d="M31 44V48A7 7 0 0 0 38 55H49" />
    </>
  ),
  colesterol: (
    <>
      <F d="M17.5 41C24 37 29 37 34 40C39 43 45 43 51 40A17 17 0 0 1 17.5 41Z" />
      <S d="M32 8C32 8 15 26.5 15 39A17 17 0 0 0 49 39C49 26.5 32 8 32 8Z" />
      <S d="M15.5 40C21 36 26 36 31 39C36 42 42 42 48.5 39" detail />
    </>
  ),
  palpitacao: (
    <>
      <F d={HEART_96} at={[35, 36]} scale={1.45} />
      <S d={HEART_96} at={[32, 33]} scale={1.45} />
      <S d="M5 33H22L26.5 24L34 42L38.5 33H59" detail />
    </>
  ),
  hormonio: (
    <>
      <F d="M27 21L39.1 28V42L27 49L14.9 42V28Z" />
      <S d="M24 18L36.1 25V39L24 46L11.9 39V25Z" />
      <S d="M36.1 25L44.5 20M36.1 39L44.5 44M24 46V53" />
      <S d={circle(49, 17.5, 5)} detail />
      <S d={circle(49, 46.5, 5)} detail />
    </>
  ),
  familia: (
    <>
      <F d={HEART_96} at={[34.5, 48.5]} scale={0.82} />
      <S d={circle(18, 15, 7)} />
      <S d={circle(46, 15, 7)} />
      <S d="M18 22V28H46V22M32 28V35" />
      <S d={HEART_96} at={[32, 46]} scale={0.82} detail />
    </>
  ),
  conversa: (
    <>
      <F d="M27 27H57V47H52V54L44 47H27Z" />
      <S d="M22 36H17L9 43V36H8V11H42V21" />
      <S d="M24 23H56V44H51V52L42 44H24Z" />
      <S d="M32 31H48M32 37H42" detail />
    </>
  ),
  avaliacao: (
    <>
      <F d={circle(50, 33, 7)} />
      <S d="M14 9V21A11.5 11.5 0 0 0 37 21V9" />
      <S d="M14 9H18.5M37 9H32.5" />
      <S d="M25.500 32.500V43A11 11 0 0 0 47.500 43V37" />
      <S d={circle(47.5, 30, 7)} detail />
    </>
  ),
  exames: (
    <>
      <F d="M17 13H51V59H17Z" />
      <S d="M39 8H13V54H47V16Z" />
      <S d="M39 8V16H47" />
      <S d="M19 33H25L28.500 25.500L34 40.500L37 33H41.500" detail />
      <S d="M20 46.500H33" />
    </>
  ),
  plano: (
    <>
      <F d="M14 17H56V57H14Z" />
      <S d="M10 13H52V53H10Z" />
      <S d="M10 23H52M20 8V17M42 8V17" />
      <S d={HEART_96} at={[31, 38]} scale={0.72} detail />
    </>
  ),
  graduacao: (
    <>
      <F d="M18 31L34 38L50 31V44C46 49 40 51 34 51C28 51 22 49 18 44Z" />
      <S d="M32 13L58 25L32 37L6 25Z" />
      <S d="M16 30V43C20 48 26 50 32 50C38 50 44 48 48 43V30" />
      <S d="M58 25V40" detail />
    </>
  ),
  posgraduacao: (
    <>
      <F d="M35 21C41 16 50 15 59 17V51C50 49 41 50 35 55Z" />
      <S d="M32 17C26 12 17 11 7 13V47C17 45 26 46 32 51C38 46 47 45 57 47V13C47 11 38 12 32 17Z" />
      <S d="M32 17V51" />
      <S d="M15 23C19 22.500 22 23.200 25 24.800M15 31C19 30.500 22 31.200 25 32.800" detail />
    </>
  ),
  especialista: (
    <>
      <F d={circle(35, 26, 17)} />
      <S d={circle(32, 23, 17)} />
      <S d="M23 38L18 57L32 50L46 57L41 38" />
      <S d="M25 23.500L30 28.500L39.500 18" detail />
    </>
  ),
  localizacao: (
    <>
      <F d="M35 58S54 41 54 27A19 19 0 0 0 16 27C16 41 35 58 35 58Z" />
      <S d="M32 55S51 38 51 24A19 19 0 0 0 13 24C13 38 32 55 32 55Z" />
      <S d={circle(32, 24, 7)} detail />
    </>
  ),
  horario: (
    <>
      <F d={circle(35, 35, 23)} />
      <S d={circle(32, 32, 23)} />
      <S d="M32 18V32L41.500 38" detail />
    </>
  ),
  chegada: (
    <>
      <F d="M20 55V25A15 15 0 0 1 50 25V55Z" />
      <S d="M16 53V24A16 16 0 0 1 48 24V53" />
      <S d="M7 53H57" />
      <S d="M24 53V26A8 8 0 0 1 40 26V53" detail />
      <S d="M35 39V41" />
    </>
  ),
} as const;

export type ServiceArtName = keyof typeof ART;
export type LineIconName = keyof typeof ICON;

/** Desenha o traço quando entra na tela. Sem JS ou com movimento reduzido, já aparece pronto. */
function useDrawOnView() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.querySelectorAll<SVGPathElement>('.ico-s').forEach((shape, i) => {
      shape.style.setProperty('--i', String(i));
    });
    el.dataset.draw = 'pending';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.draw = 'done';
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.draw;
    };
  }, []);

  return ref;
}

export const ServiceArt: React.FC<{ name: ServiceArtName; className?: string }> = ({
  name,
  className = '',
}) => {
  const ref = useDrawOnView();
  return (
    <svg
      ref={ref}
      viewBox="0 0 120 120"
      className={`ico ico--art ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      {ART[name]}
    </svg>
  );
};

export const LineIcon: React.FC<{ name: LineIconName; className?: string }> = ({
  name,
  className = '',
}) => {
  const ref = useDrawOnView();
  return (
    <svg
      ref={ref}
      viewBox="0 0 64 64"
      className={`ico ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      {ICON[name]}
    </svg>
  );
};

/* ---------- Glifos de interface ---------- */

export const ArrowOut: React.FC = () => (
  <svg viewBox="0 0 16 16" className="glyph-arrow" aria-hidden="true" focusable="false">
    <path d="M3.500 12.500L12.500 3.500M5.500 3.500H12.500V10.500" />
  </svg>
);

export const Stars: React.FC<{ label: string }> = ({ label }) => (
  <span className="stars" role="img" aria-label={label}>
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2.600L14.800 8.700L21.400 9.500L16.500 14.100L17.800 20.700L12 17.400L6.200 20.700L7.500 14.100L2.600 9.500L9.200 8.700Z" />
      </svg>
    ))}
  </span>
);

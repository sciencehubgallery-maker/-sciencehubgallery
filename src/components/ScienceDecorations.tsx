import React from 'react';

/**
 * Subtle scientific vector illustrations (molecular rings, orbital paths, wave forms)
 * used as crisp background accents across sections.
 */
export const MolecularBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 360 360"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Benzene ring structure */}
    <polygon
      points="180,55 245,92 245,168 180,205 115,168 115,92"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeOpacity="0.35"
    />
    <circle
      cx="180"
      cy="130"
      r="42"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeDasharray="6 5"
      strokeOpacity="0.35"
    />
    {/* Bond extensions */}
    <line x1="180" y1="55" x2="180" y2="20" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
    <line x1="245" y1="92" x2="282" y2="70" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
    <line x1="245" y1="168" x2="282" y2="190" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
    <line x1="115" y1="168" x2="78" y2="190" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
    <circle cx="180" cy="20" r="5" fill="#22D3EE" fillOpacity="0.45" />
    <circle cx="282" cy="70" r="4" fill="#FBBF24" fillOpacity="0.55" />
    <circle cx="282" cy="190" r="5" fill="#22D3EE" fillOpacity="0.45" />
    <circle cx="78" cy="190" r="4" fill="#FBBF24" fillOpacity="0.55" />

    {/* Sine wave & coordinate axes */}
    <path
      d="M40 285 Q 85 240, 130 285 T 220 285 T 310 285"
      stroke="#22D3EE"
      strokeWidth="1.5"
      strokeOpacity="0.35"
    />
    <line x1="30" y1="285" x2="325" y2="285" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
  </svg>
);

export const FormulaWatermarkStrip: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none font-mono text-xs tracking-wider text-cyan-300/35 ${className}`}
  >
    <span>E = mc²</span>
    <span className="mx-3 text-gold-400/40">•</span>
    <span>F = ma</span>
    <span className="mx-3 text-gold-400/40">•</span>
    <span>PV = nRT</span>
    <span className="mx-3 text-gold-400/40">•</span>
    <span>∫ f(x) dx</span>
    <span className="mx-3 text-gold-400/40">•</span>
    <span>ΔG = ΔH − TΔS</span>
  </div>
);

const HERO_FORMULAS = [
  { text: 'E = mc²', className: 'left-[4%] top-[14%] -rotate-6 text-lg sm:text-2xl' },
  { text: '∫ f(x) dx', className: 'left-[38%] top-[11%] rotate-3 text-base sm:text-xl' },
  { text: 'PV = nRT', className: 'right-[6%] top-[14%] rotate-6 text-lg sm:text-2xl' },
  { text: 'F = ma', className: 'left-[46%] top-[38%] -rotate-12 text-base sm:text-lg' },
  { text: 'sin²θ + cos²θ = 1', className: 'left-[5%] bottom-[26%] rotate-2 text-sm sm:text-base' },
  { text: 'ΔG = ΔH − TΔS', className: 'left-[36%] bottom-[28%] -rotate-3 text-sm sm:text-lg' },
  { text: 'λ = h / p', className: 'right-[5%] bottom-[26%] -rotate-6 text-base sm:text-xl' },
  { text: 'x = (-b ± √(b² - 4ac)) / 2a', className: 'left-[16%] top-[23%] rotate-2 hidden lg:block text-sm' },
  { text: 'v² = u² + 2as', className: 'right-[28%] top-[18%] -rotate-6 hidden md:block text-sm sm:text-base' },
];

export const HeroFormulaBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
  >
    {HERO_FORMULAS.map((item) => (
      <span
        key={item.text}
        className={`absolute font-mono font-bold tracking-wide text-blue-900/[0.11] ${item.className}`}
      >
        {item.text}
      </span>
    ))}

    {/* Subtle hexagonal molecular ring on top-right edge */}
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className="absolute -right-8 top-24 hidden h-44 w-44 text-blue-700/[0.08] md:block"
    >
      <polygon
        points="90,25 140,54 140,112 90,141 40,112 40,54"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle
        cx="90"
        cy="83"
        r="30"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
    </svg>
  </div>
);

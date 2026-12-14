import { motion } from 'framer-motion';

interface JuslexLogoProps {
  showWordmark?: boolean;
  size?: 'md' | 'sm';
}

export function JuslexLogo({ showWordmark = true, size = 'md' }: JuslexLogoProps) {
  const iconDim = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 group select-none">
      {/* Custom chamfered JX architectural chip sigil */}
      <motion.span
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className={`relative inline-flex items-center justify-center ${iconDim}`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          {/* Outer chamfered die silhouette */}
          <path
            d="M10 2.5H31.5L37.5 8.5V30L30 37.5H8.5L2.5 31.5V10L10 2.5Z"
            className="stroke-[var(--border-strong)] group-hover:stroke-[var(--accent)] transition-colors duration-300"
            strokeWidth="1.35"
            fill="var(--accent-soft)"
            fillOpacity="0.45"
          />

          {/* Subtle corner registration ticks */}
          <path
            d="M7 12V9.5L9.5 7H12"
            stroke="var(--accent)"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Stylized geometric 'J' stem + angled hook */}
          <path
            d="M17.5 11.5V23.5L13.5 27.5H10.5"
            stroke="var(--ink)"
            strokeWidth="2.35"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M14.5 11.5H20.5"
            stroke="var(--ink)"
            strokeWidth="2.2"
            strokeLinecap="square"
          />

          {/* Interlocking diagonal 'X' / signal glyph */}
          <path
            d="M21.5 17.5L29 27.5"
            stroke="var(--accent)"
            strokeWidth="2.35"
            strokeLinecap="square"
            className="transition-transform duration-300 origin-[25px_22.5px] group-hover:rotate-6"
          />
          <path
            d="M29 17.5L21.5 27.5"
            stroke="var(--accent-bright)"
            strokeWidth="2.35"
            strokeLinecap="square"
            className="transition-transform duration-300 origin-[25px_22.5px] group-hover:-rotate-6"
          />

          {/* Active corner signal pin */}
          <circle
            cx="30.5"
            cy="10"
            r="2"
            fill="var(--status)"
            className="transition-transform duration-300 origin-[30.5px_10px] group-hover:scale-125"
          />
        </svg>
      </motion.span>

      {showWordmark && (
        <span className="inline-flex items-baseline leading-none">
          <span className="text-[17px] font-semibold tracking-[-0.04em] text-[var(--ink)]">
            jus
          </span>
          <span className="font-mono text-[15px] font-medium tracking-[-0.02em] text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-[1px]">
            lex
          </span>
          <span className="ml-0.5 font-mono text-[13px] text-[var(--status)] opacity-85 group-hover:opacity-100 transition-opacity">
            _
          </span>
        </span>
      )}
    </span>
  );
}

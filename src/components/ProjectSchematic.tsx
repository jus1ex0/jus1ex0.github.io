import type { ProjectItem } from '../data/content';

interface ProjectSchematicProps {
  type: ProjectItem['schematic'];
}

export function ProjectSchematic({ type }: ProjectSchematicProps) {
  return (
    <div className="relative h-36 sm:h-40 w-full overflow-hidden border border-[var(--border)] bg-[var(--code-bg)] px-4 py-3 flex items-center justify-center">
      {/* Subtle CAD schematic grid */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundSize: '20px 20px',
          backgroundImage:
            'linear-gradient(to right, rgba(126,195,242,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(126,195,242,0.12) 1px, transparent 1px)',
        }}
      />

      {type === 'bot-hub' && (
        <svg viewBox="0 0 380 112" className="relative w-full h-full max-w-[360px]" aria-hidden="true">
          <g fill="none" stroke="#6bb4e6" strokeWidth="1.2">
            <rect x="8" y="34" width="76" height="44" fill="#0d1c30" />
            <rect x="116" y="16" width="110" height="36" fill="#10253f" stroke="#8bc7ee" />
            <rect x="116" y="64" width="110" height="34" fill="#0d1c30" />
            <rect x="264" y="16" width="106" height="36" fill="#0d1c30" />
            <rect x="264" y="64" width="106" height="34" fill="#0d1c30" />

            <path d="M84 50 H100 V34 H116" strokeOpacity="0.35" />
            <path d="M84 62 H100 V81 H116" strokeOpacity="0.3" />
            <path d="M226 34 H264" strokeOpacity="0.35" />
            <path d="M226 81 H264" strokeOpacity="0.35" />

            <path d="M84 50 H100 V34 H116" stroke="#8fd2ff" className="svg-wire-flow" />
            <path d="M84 62 H100 V81 H116" stroke="#4fd1a5" className="svg-wire-flow-slow" />
            <path d="M226 34 H264" stroke="#8fd2ff" className="svg-wire-flow" />
            <path d="M226 81 H264" stroke="#4fd1a5" className="svg-wire-flow-slow" />
          </g>
          <g fill="#c9e3f8" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            <text x="46" y="53" textAnchor="middle">TELEGRAM</text>
            <text x="46" y="66" textAnchor="middle" fill="#6f9cc0" fontSize="8">WEBHOOK</text>
            <text x="171" y="32" textAnchor="middle">AIOGRAM 3</text>
            <text x="171" y="44" textAnchor="middle" fill="#7fc6f2" fontSize="8">DIALOGS + DI</text>
            <text x="171" y="84" textAnchor="middle">LITESTAR API</text>
            <text x="317" y="32" textAnchor="middle">TASKIQ</text>
            <text x="317" y="44" textAnchor="middle" fill="#6f9cc0" fontSize="8">ASYNC QUEUE</text>
            <text x="317" y="84" textAnchor="middle">POSTGRESQL</text>
          </g>
        </svg>
      )}

      {type === 'uart-desk' && (
        <svg viewBox="0 0 380 112" className="relative w-full h-full max-w-[360px]" aria-hidden="true">
          <g fill="none" stroke="#6bb4e6" strokeWidth="1.2">
            <rect x="10" y="24" width="84" height="64" fill="#0d1c30" />
            <rect x="128" y="18" width="104" height="76" fill="#10253f" stroke="#8bc7ee" />
            <rect x="262" y="24" width="108" height="64" fill="#0d1c30" />

            <path d="M94 44 H128" strokeOpacity="0.3" />
            <path d="M128 68 H94" strokeOpacity="0.3" />
            <path d="M232 56 H262" strokeOpacity="0.3" />

            <path d="M94 44 H128" stroke="#8fd2ff" className="svg-wire-flow" />
            <path d="M128 68 H94" stroke="#4fd1a5" className="svg-wire-flow-slow" />
            <path d="M232 56 H262" stroke="#8fd2ff" className="svg-wire-flow" />

            <path
              d="M274 68 L286 68 L292 48 L300 72 L308 42 L316 64 L324 54 L334 62 L344 46 L356 62"
              stroke="#4fd1a5"
              strokeWidth="1.5"
              className="svg-wave-pulse"
            />
          </g>
          <g fill="#c9e3f8" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            <text x="52" y="50" textAnchor="middle">ARDUINO</text>
            <text x="52" y="64" textAnchor="middle" fill="#6f9cc0" fontSize="8">ADC + CRC8</text>
            <text x="111" y="38" textAnchor="middle" fill="#7fc6f2" fontSize="7.5">TX/RX</text>
            <text x="180" y="44" textAnchor="middle">PYSIDE6</text>
            <text x="180" y="59" textAnchor="middle" fill="#7fc6f2" fontSize="8">QTHREAD</text>
            <text x="180" y="74" textAnchor="middle" fill="#6f9cc0" fontSize="8">SQLITE WAL</text>
            <text x="316" y="38" textAnchor="middle" fontSize="8.5">LIVE PLOT</text>
          </g>
        </svg>
      )}

      {type === 'web-ops' && (
        <svg viewBox="0 0 380 112" className="relative w-full h-full max-w-[360px]" aria-hidden="true">
          <g fill="none" stroke="#6bb4e6" strokeWidth="1.2">
            <rect x="14" y="14" width="152" height="84" fill="#0d1c30" />
            <line x1="14" y1="32" x2="166" y2="32" strokeOpacity="0.5" />
            <rect x="26" y="42" width="58" height="44" fill="#10253f" />
            <rect x="92" y="42" width="62" height="19" fill="#10253f" />
            <rect x="92" y="67" width="62" height="19" fill="#10253f" />

            <rect x="218" y="20" width="146" height="32" fill="#10253f" stroke="#8bc7ee" />
            <rect x="218" y="64" width="146" height="30" fill="#0d1c30" />

            <path d="M166 44 H218" strokeOpacity="0.3" />
            <path d="M218 76 H166" strokeOpacity="0.3" />
            <path d="M166 44 H218" stroke="#4fd1a5" className="svg-wire-flow" />
            <path d="M218 76 H166" stroke="#8fd2ff" className="svg-wire-flow-slow" />
          </g>
          <g fill="#c9e3f8" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            <text x="90" y="26" textAnchor="middle" fill="#7fc6f2" fontSize="8">REACT + TS SPA</text>
            <text x="192" y="38" textAnchor="middle" fill="#4fd1a5" fontSize="7.5">WS</text>
            <text x="192" y="70" textAnchor="middle" fill="#6f9cc0" fontSize="7.5">REST</text>
            <text x="291" y="40" textAnchor="middle">LITESTAR / GRANIAN</text>
            <text x="291" y="83" textAnchor="middle" fill="#8fb3d1">DOCKER + REDIS</text>
          </g>
        </svg>
      )}

      {type === 'asm-core' && (
        <svg viewBox="0 0 380 112" className="relative w-full h-full max-w-[360px]" aria-hidden="true">
          <g fill="none" stroke="#6bb4e6" strokeWidth="1.2">
            <rect x="14" y="18" width="118" height="76" fill="#10253f" stroke="#8bc7ee" />
            <line x1="14" y1="43" x2="132" y2="43" strokeOpacity="0.5" />
            <line x1="14" y1="68" x2="132" y2="68" strokeOpacity="0.5" />
            <rect x="164" y="18" width="90" height="76" fill="#0d1c30" />
            <rect x="282" y="18" width="84" height="76" fill="#0d1c30" />

            <path d="M132 56 H164" strokeOpacity="0.3" />
            <path d="M254 56 H282" strokeOpacity="0.3" />
            <path d="M132 56 H164" stroke="#8fd2ff" className="svg-wire-flow" />
            <path d="M254 56 H282" stroke="#4fd1a5" className="svg-wire-flow" />
          </g>
          <g fill="#c9e3f8" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            <text x="73" y="34" textAnchor="middle">AX : 0x4A2F</text>
            <text x="73" y="59" textAnchor="middle" fill="#7fc6f2">SI : DS+0010</text>
            <text x="73" y="84" textAnchor="middle" fill="#8fb3d1">CX : 0x00FF</text>
            <text x="209" y="50" textAnchor="middle">TASM x86</text>
            <text x="209" y="66" textAnchor="middle" fill="#6f9cc0" fontSize="8">PROC / LOOP</text>
            <text x="324" y="50" textAnchor="middle">INT 21h</text>
            <text x="324" y="66" textAnchor="middle" fill="#4fd1a5" fontSize="8">0xB800 MEM</text>
          </g>
        </svg>
      )}
    </div>
  );
}

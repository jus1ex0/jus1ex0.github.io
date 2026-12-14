import { useEffect, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Cpu, Globe, Monitor, Code2, GitBranch } from 'lucide-react';
import type { WorkbenchLayer } from '../data/content';

interface HeroWorkbenchProps {
  layers: WorkbenchLayer[];
  title: string;
  subtitle: string;
  pipelineCaption: string;
  inspectToggleOn: string;
  inspectToggleOff: string;
}

const LAYER_ICONS: Record<WorkbenchLayer['id'], typeof Bot> = {
  bots: Bot,
  web: Globe,
  desktop: Monitor,
  lowlevel: Cpu,
};

function tokenColor(kind?: 'kw' | 'fn' | 'str' | 'num' | 'cm' | 'type' | 'op'): string {
  switch (kind) {
    case 'kw':
      return '#79b8ec';
    case 'fn':
      return '#b3e0ff';
    case 'type':
      return '#7fd4c8';
    case 'str':
      return '#a8d5a2';
    case 'num':
      return '#e6c28b';
    case 'cm':
      return '#5c7894';
    default:
      return '#d9e7f5';
  }
}

export function HeroWorkbench({
  layers,
  title,
  subtitle,
  pipelineCaption,
  inspectToggleOn,
  inspectToggleOff,
}: HeroWorkbenchProps) {
  const [activeId, setActiveId] = useState<WorkbenchLayer['id']>(layers[0].id);
  const [showPipeline, setShowPipeline] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const active = layers.find((layer) => layer.id === activeId) ?? layers[0];

  useEffect(() => {
    if (!showPipeline) return;
    setActiveStep(0);
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % active.pipelineNodes.length);
    }, 1150);
    return () => window.clearInterval(id);
  }, [showPipeline, active.id, active.pipelineNodes.length]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="workbench-frame cad-corners spotlight-card flex flex-col"
    >
      {/* Top chrome bar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-[rgba(142,192,232,0.14)] flex items-center justify-between gap-3 bg-[#08101c]/90">
        <div className="flex items-center gap-3 min-w-0">
          <span className="status-dot shrink-0" />
          <div className="min-w-0">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#7ab8e6]">
              {title}
            </div>
            <div className="text-[11px] text-[#7a96b2] truncate">{subtitle}</div>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowPipeline((prev) => !prev)}
          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[rgba(142,192,232,0.24)] bg-[#0f1d30] hover:bg-[#152842] hover:border-[#7ab8e6] font-mono text-[10px] tracking-wider uppercase text-[#b6daf4] transition-colors"
        >
          {showPipeline ? (
            <>
              <Code2 className="w-3.5 h-3.5 text-[#7ab8e6]" />
              <span>{inspectToggleOff}</span>
            </>
          ) : (
            <>
              <GitBranch className="w-3.5 h-3.5 text-[#7ab8e6]" />
              <span>{inspectToggleOn}</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Layer selector tabs */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 border-b border-[rgba(142,192,232,0.12)] bg-[#070f1a]"
        role="tablist"
        aria-label={title}
      >
        {layers.map((layer) => {
          const Icon = LAYER_ICONS[layer.id];
          const isSelected = layer.id === active.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(layer.id)}
              className={`relative px-3 py-3 text-left transition-colors border-r last:border-r-0 border-[rgba(142,192,232,0.1)] ${
                isSelected
                  ? 'bg-[#0f1f33] text-[#eef6fd]'
                  : 'text-[#7b97b3] hover:text-[#c7dff4] hover:bg-[#0b1626]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] tracking-widest text-[#5e8bb3]">
                  {layer.index}
                </span>
                <Icon
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isSelected ? 'text-[#7ec3f2] scale-110' : 'text-[#55708a]'
                  }`}
                />
              </div>
              <div className="text-xs font-medium truncate">{layer.tabLabel}</div>
              {isSelected && (
                <motion.div
                  layoutId="workbench-tab-underline"
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#69b4e8]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main viewport: Code or Pipeline */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-[#060c15]/95">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#7a97b4]">
          <span className="truncate text-[#a7cce8]">{active.fileName}</span>
          <span className="shrink-0 px-2 py-0.5 bg-[#0e1c2f] border border-[rgba(142,192,232,0.18)] text-[10px] text-[#8bc7ee]">
            {active.runtimeLabel}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!showPipeline ? (
            <motion.div
              key={`${active.id}-code`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="border border-[rgba(142,192,232,0.14)] bg-[#050a11] p-3.5 sm:p-4 overflow-x-auto code-scroll"
            >
              <pre className="m-0 font-mono text-[11.5px] sm:text-[12px] leading-[1.72]">
                {active.codeLines.map((line, lineIdx) => (
                  <motion.div
                    key={line.num}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: lineIdx * 0.03 }}
                    className="flex gap-3.5 whitespace-pre"
                  >
                    <span className="select-none text-[#3d5670] w-5 text-right shrink-0">
                      {line.num}
                    </span>
                    <span>
                      {line.tokens.length === 0 ? (
                        ' '
                      ) : (
                        line.tokens.map((tok, i) => (
                          <span key={i} style={{ color: tokenColor(tok.kind) }}>
                            {tok.text}
                          </span>
                        ))
                      )}
                      {lineIdx === active.codeLines.length - 1 && (
                        <span className="code-caret" aria-hidden="true" />
                      )}
                    </span>
                  </motion.div>
                ))}
              </pre>
            </motion.div>
          ) : (
            <motion.div
              key={`${active.id}-pipeline`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="border border-[rgba(142,192,232,0.14)] bg-[#050a11] p-4 sm:p-5 min-h-[196px] flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#6faad6]">
                  {pipelineCaption}
                </span>
                <span className="font-mono text-[10px] text-[#4fd1a5]">
                  STEP 0{activeStep + 1} / 0{active.pipelineNodes.length}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {active.pipelineNodes.map((node, idx) => {
                  const isPulsing = idx === activeStep;
                  return (
                    <div key={node} className="flex items-center gap-2">
                      <motion.div
                        animate={{
                          scale: isPulsing ? 1.04 : 1,
                          borderColor: isPulsing
                            ? 'rgba(126, 195, 242, 0.85)'
                            : 'rgba(126, 195, 242, 0.22)',
                          backgroundColor: isPulsing ? '#132a46' : '#0c1a2c',
                        }}
                        transition={{ duration: 0.25 }}
                        className="px-3 py-2 border text-xs font-mono text-[#e2f0fc]"
                      >
                        <span
                          className={`mr-1.5 ${
                            isPulsing ? 'text-[#4fd1a5]' : 'text-[#5d95bf]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        {node}
                      </motion.div>
                      {idx < active.pipelineNodes.length - 1 && (
                        <motion.span
                          animate={{
                            opacity: idx === activeStep ? 1 : 0.45,
                            x: idx === activeStep ? 2 : 0,
                          }}
                          transition={{ duration: 0.25 }}
                          className="font-mono text-[#6cb8eb] text-xs"
                        >
                          →
                        </motion.span>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs leading-relaxed text-[#92afc9] m-0">{active.summary}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom description & sharp specs grid */}
        <div className="space-y-3">
          {!showPipeline && (
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#95b1cb] m-0">
              {active.summary}
            </p>
          )}

          <div className="grid grid-cols-3 border border-[rgba(142,192,232,0.14)] divide-x divide-[rgba(142,192,232,0.14)] bg-[#0a1423]">
            {active.highlights.map((item) => (
              <div key={item.label} className="px-2.5 py-2">
                <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#5f7e9c]">
                  {item.label}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-[#dcebf8] mt-0.5 truncate">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

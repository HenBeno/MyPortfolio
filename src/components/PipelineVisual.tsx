import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  User,
  Bot,
  FileCode2,
  GitBranch,
  Cloud,
  Smartphone,
  BarChart3,
  Brain,
  type LucideIcon,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type StepKey =
  | 'manual'
  | 'jiraAgent'
  | 'cucumberAgent'
  | 'deploy'
  | 'ado'
  | 'mobileApi'
  | 'reportPortal'
  | 'aiLogs';

interface PipelineStep {
  key: StepKey;
  icon: LucideIcon;
  step: string;
  accent: string;
  isAi: boolean;
  row: 0 | 1;
  col: number;
}

const STEPS: PipelineStep[] = [
  { key: 'manual', icon: User, step: '01', accent: '#fbbf24', isAi: false, row: 0, col: 0 },
  { key: 'jiraAgent', icon: Bot, step: '02', accent: '#A855F7', isAi: true, row: 0, col: 1 },
  { key: 'cucumberAgent', icon: FileCode2, step: '03', accent: '#A855F7', isAi: true, row: 0, col: 2 },
  { key: 'deploy', icon: GitBranch, step: '04', accent: '#00D9FF', isAi: false, row: 0, col: 3 },
  { key: 'ado', icon: Cloud, step: '05', accent: '#00D9FF', isAi: false, row: 1, col: 0 },
  { key: 'mobileApi', icon: Smartphone, step: '06', accent: '#00D9FF', isAi: false, row: 1, col: 1 },
  { key: 'reportPortal', icon: BarChart3, step: '07', accent: '#00D9FF', isAi: false, row: 1, col: 2 },
  { key: 'aiLogs', icon: Brain, step: '08', accent: '#A855F7', isAi: true, row: 1, col: 3 },
];

/** SVG connector paths — snake: row1 L→R, drop, row2 L→R */
const CONNECTORS: { d: string; ai: boolean; delay: number }[] = [
  { d: 'M 168 70 H 302', ai: false, delay: 0 },
  { d: 'M 363 70 H 497', ai: true, delay: 0.35 },
  { d: 'M 558 70 H 692', ai: true, delay: 0.7 },
  { d: 'M 722 86 C 722 104 722 112 430 112 C 138 112 138 120 138 136', ai: false, delay: 1.05 },
  { d: 'M 168 156 H 302', ai: false, delay: 1.4 },
  { d: 'M 363 156 H 497', ai: false, delay: 1.75 },
  { d: 'M 558 156 H 692', ai: true, delay: 2.1 },
];

const PipelineVisual = () => {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative py-16 md:py-24 bg-dark-bg border-y border-dark-border/50 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,217,255,0.08), transparent), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(168,85,247,0.1), transparent)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-primary font-mono text-xs uppercase tracking-[0.25em] mb-3">
            {t('pipeline.title')}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-dark-text max-w-2xl mx-auto leading-snug">
            {t('pipeline.subtitle')}
          </h2>
        </motion.div>

        {/* Desktop: 2×4 grid + SVG connectors */}
        <div className="hidden lg:block max-w-5xl mx-auto relative">
          <svg
            viewBox="0 0 860 200"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="pipe-grad-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#00D9FF" />
              </linearGradient>
              <linearGradient id="pipe-grad-purple" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
              <filter id="pipe-glow">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {CONNECTORS.map(({ d, ai, delay }, i) => (
              <g key={i}>
                <path d={d} fill="none" stroke="#2a2a2a" strokeWidth={3} strokeLinecap="round" />
                <path
                  d={d}
                  fill="none"
                  stroke={ai ? 'url(#pipe-grad-purple)' : 'url(#pipe-grad-cyan)'}
                  strokeWidth={2}
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  className={reducedMotion ? '' : 'pipeline-flow'}
                  style={{ animationDelay: `${delay}s` }}
                  filter="url(#pipe-glow)"
                />
                {!reducedMotion && (
                  <circle r={5} fill={ai ? '#A855F7' : '#00D9FF'} filter="url(#pipe-glow)">
                    <animateMotion
                      dur="2.8s"
                      repeatCount="indefinite"
                      begin={`${delay}s`}
                      path={d}
                    />
                  </circle>
                )}
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-4 grid-rows-2 gap-x-4 gap-y-20 relative z-10">
            {STEPS.map((step, index) => (
              <PipelineNode key={step.key} step={step} index={index} t={t} large />
            ))}
          </div>

          <div className="grid grid-cols-3 mt-8 px-4 text-[10px] font-mono uppercase tracking-widest">
            <span className="text-ai/60 text-center">{t('pipeline.zoneAgents')}</span>
            <span className="text-primary/60 text-center">{t('pipeline.zoneExecution')}</span>
            <span className="text-ai/80 text-center">{t('pipeline.zoneIntelligence')}</span>
          </div>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <div className="lg:hidden max-w-md mx-auto relative">
          <div
            className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/40 via-primary/50 to-ai/60"
            style={{ left: '27px' }}
            aria-hidden
          />
          <div className="space-y-6">
            {STEPS.map((step, index) => (
              <div key={step.key} className="flex gap-4 items-start relative">
                {!reducedMotion && index < STEPS.length - 1 && (
                  <motion.div
                    className="absolute w-1 h-6 rounded-full"
                    style={{
                      left: '24px',
                      top: '56px',
                      background: step.isAi ? '#A855F7' : '#00D9FF',
                    }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                  />
                )}
                <PipelineNode step={step} index={index} t={t} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface PipelineNodeProps {
  step: PipelineStep;
  index: number;
  t: (key: string) => string;
  large?: boolean;
}

const PipelineNode = ({ step, index, t, large = false }: PipelineNodeProps) => {
  const { key, icon: Icon, step: stepNum, accent, isAi } = step;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      className={`flex flex-col items-center text-center group ${large ? '' : 'flex-row gap-4 items-start text-left w-full'}`}
    >
      <div className={`relative ${large ? 'mb-3' : 'shrink-0'}`}>
        <div
          className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300 ${isAi ? 'bg-ai/40' : ''}`}
          style={{ backgroundColor: isAi ? undefined : `${accent}30` }}
        />
        <div
          className={`relative flex items-center justify-center rounded-2xl border-2 bg-dark-card transition-transform duration-300 group-hover:scale-105 ${
            large ? 'w-16 h-16' : 'w-14 h-14'
          } ${isAi ? 'border-ai/50 shadow-[0_0_24px_rgba(168,85,247,0.2)]' : ''}`}
          style={{ borderColor: isAi ? undefined : `${accent}50`, color: accent }}
        >
          <Icon size={large ? 28 : 24} />
          <span
            className="absolute -top-2 -right-2 min-w-[22px] h-[22px] px-1 flex items-center justify-center rounded-full bg-dark-bg border text-[10px] font-mono font-bold"
            style={{ borderColor: `${accent}60`, color: accent }}
          >
            {stepNum}
          </span>
          {isAi && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-ai/20 border border-ai/40 text-ai-light whitespace-nowrap">
              {t('pipeline.badgeAi')}
            </span>
          )}
        </div>
      </div>

      <div className={large ? '' : 'flex-1 pt-1'}>
        <p className={`font-semibold text-dark-text leading-tight ${large ? 'text-sm' : 'text-base'}`}>
          {t(`pipeline.${key}`)}
        </p>
        <p className={`text-dark-muted mt-0.5 leading-snug ${large ? 'text-[11px] font-mono' : 'text-xs'}`}>
          {t(`pipeline.${key}Desc`)}
        </p>
      </div>
    </motion.div>
  );
};

export default PipelineVisual;

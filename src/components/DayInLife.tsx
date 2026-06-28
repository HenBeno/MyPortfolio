import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Cloud, Bot, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useRTL } from '../hooks/useRTL';

const FRAMES = [
  { key: 'morning', icon: Smartphone, color: '#00D9FF', glow: 'rgba(0,217,255,0.15)' },
  { key: 'noon', icon: Cloud, color: '#00D9FF', glow: 'rgba(0,217,255,0.12)' },
  { key: 'afternoon', icon: Bot, color: '#A855F7', glow: 'rgba(168,85,247,0.18)' },
] as const;

const AUTO_INTERVAL_MS = 7000;

const DayInLife = () => {
  const { t } = useTranslation();
  const { isRTL } = useRTL();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number) => {
    setActive((prev) => {
      if (index === prev) return prev;
      setDirection(index > prev ? 1 : -1);
      return index;
    });
    setPaused(true);
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % FRAMES.length);
    setPaused(true);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + FRAMES.length) % FRAMES.length);
    setPaused(true);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % FRAMES.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [reducedMotion, paused, active]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current?.contains(document.activeElement) &&
          document.activeElement !== document.body) return;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        isRTL ? goPrev() : goNext();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        isRTL ? goNext() : goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isRTL]);

  const slide = (isRTL ? -1 : 1) * direction;

  const contentVariants = {
    enter: { x: slide * 48, opacity: 0, scale: 0.97 },
    center: { x: 0, opacity: 1, scale: 1 },
    exit: { x: slide * -48, opacity: 0, scale: 0.97 },
  };

  const frame = FRAMES[active];
  const Icon = frame.icon;

  return (
    <section
      ref={sectionRef}
      className="relative bg-dark-bg border-y border-dark-border/50 py-20 md:py-28 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 60%, ${frame.glow}, transparent)`,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-primary font-mono text-xs uppercase tracking-[0.25em] mb-4"
        >
          {t('dayInLife.label')}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-3xl md:text-4xl font-bold text-dark-text text-center mb-12 md:mb-16"
        >
          {t('dayInLife.title')}
        </motion.h2>

        {/* Timeline stepper */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="relative flex items-start justify-between">
            <div className="absolute top-5 left-[16.67%] right-[16.67%] h-0.5 bg-dark-border hidden sm:block">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-ai origin-left rtl:origin-right"
                animate={{ width: `${(active / (FRAMES.length - 1)) * 100}%` }}
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeInOut' }}
              />
            </div>

            {FRAMES.map(({ key, icon: StepIcon, color }, i) => {
              const isActive = i === active;
              const isPast = i < active;
              return (
                <button
                  key={key}
                  onClick={() => goTo(i)}
                  className="relative z-10 flex flex-col items-center gap-2 flex-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1"
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={t(`dayInLife.${key}.title`)}
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      borderColor: isActive ? color : isPast ? `${color}80` : '#2a2a2a',
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center border-2 bg-dark-card transition-shadow"
                    style={{
                      color: isActive || isPast ? color : '#a3a3a3',
                      boxShadow: isActive ? `0 0 20px ${color}40` : 'none',
                    }}
                  >
                    <StepIcon size={18} />
                  </motion.div>
                  <span
                    className={`text-[11px] font-mono uppercase tracking-wide transition-colors hidden sm:block ${
                      isActive ? 'text-dark-text font-semibold' : 'text-dark-muted group-hover:text-dark-text'
                    }`}
                  >
                    {t(`dayInLife.${key}.time`)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative min-h-[280px] md:min-h-[260px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={frame.key}
                custom={direction}
                variants={reducedMotion ? undefined : contentVariants}
                initial={reducedMotion ? false : 'enter'}
                animate="center"
                exit={reducedMotion ? undefined : 'exit'}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center mb-6 border-2 bg-dark-card"
                  style={{
                    borderColor: `${frame.color}50`,
                    color: frame.color,
                    boxShadow: `0 0 40px ${frame.glow}`,
                  }}
                >
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <span
                  className="text-xs font-mono uppercase tracking-widest mb-3 sm:hidden"
                  style={{ color: frame.color }}
                >
                  {t(`dayInLife.${frame.key}.time`)}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-dark-text mb-4">
                  {t(`dayInLife.${frame.key}.title`)}
                </h3>
                <p className="text-dark-muted text-base md:text-lg max-w-lg leading-relaxed">
                  {t(`dayInLife.${frame.key}.description`)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goPrev}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-dark-border text-dark-muted hover:text-primary hover:border-primary/50 transition-colors text-sm font-medium"
              aria-label={t('dayInLife.prev')}
            >
              <ChevronLeft size={18} className="rtl:rotate-180" />
              <span className="hidden sm:inline">{t('dayInLife.prev')}</span>
            </button>

            <span className="text-dark-muted text-xs font-mono tabular-nums min-w-[80px] text-center">
              {t('dayInLife.stepOf', { current: active + 1, total: FRAMES.length })}
            </span>

            <button
              onClick={goNext}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-dark-border text-dark-muted hover:text-primary hover:border-primary/50 transition-colors text-sm font-medium"
              aria-label={t('dayInLife.next')}
            >
              <span className="hidden sm:inline">{t('dayInLife.next')}</span>
              <ChevronRight size={18} className="rtl:rotate-180" />
            </button>
          </div>

          {/* Mobile dot indicators */}
          <div className="flex justify-center gap-2 mt-6 sm:hidden">
            {FRAMES.map(({ key, color }, i) => (
              <button
                key={key}
                onClick={() => goTo(i)}
                aria-label={t(`dayInLife.${key}.time`)}
                className="p-1"
              >
                <span
                  className="block w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i === active ? color : '#2a2a2a',
                    transform: i === active ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DayInLife;

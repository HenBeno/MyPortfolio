import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Layers, Brain, Sparkles, Terminal, Bot, Cpu, Workflow, GitBranch, Network } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import { useReducedMotion } from '../hooks/useReducedMotion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Hero = () => {
  const { t } = useTranslation();
  const [displayedText, setDisplayedText] = useState('');
  const fullText = t('hero.subtitle');
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const profileY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 40]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reducedMotion ? 1 : 0.3]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 50]);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedText(fullText);
      return;
    }
    let index = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 35);
    return () => clearInterval(timer);
  }, [fullText, reducedMotion]);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const badges = [
    { key: 'title1', icon: Layers, highlight: false },
    { key: 'title2', icon: Cpu, highlight: false },
    { key: 'title3', icon: Sparkles, highlight: true },
  ];

  const aiKeywords = t('hero.aiKeywords').split('·').map((k) => k.trim());

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg pt-16 md:pt-20"
    >
      <motion.div className="absolute inset-0 overflow-hidden" style={{ opacity: bgOpacity }}>
        <ParticleBackground particleCount={50} />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse motion-reduce:animate-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ai/15 rounded-full blur-3xl animate-pulse motion-reduce:animate-none" />

        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            y: gridY,
            backgroundImage: `linear-gradient(90deg, #00D9FF 1px, transparent 1px), linear-gradient(180deg, #00D9FF 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {[
          { Icon: Terminal, x: '10%', y: '15%', delay: 0, size: 28 },
          { Icon: Bot, x: '85%', y: '20%', delay: 0.3, size: 24 },
          { Icon: Brain, x: '15%', y: '70%', delay: 0.6, size: 26 },
          { Icon: Workflow, x: '80%', y: '65%', delay: 0.2, size: 30 },
          { Icon: GitBranch, x: '5%', y: '45%', delay: 0.5, size: 22 },
          { Icon: Network, x: '92%', y: '45%', delay: 0.4, size: 24 },
          { Icon: Sparkles, x: '25%', y: '85%', delay: 0.1, size: 20 },
          { Icon: Layers, x: '75%', y: '12%', delay: 0.7, size: 26 },
        ].map(({ Icon, x, y, delay, size }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            transition={{ duration: 1, delay: 0.5 + delay }}
            className="absolute text-primary pointer-events-none motion-reduce:opacity-[0.08]"
            style={{ left: x, top: y }}
          >
            <motion.div
              animate={reducedMotion ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay }}
            >
              <Icon size={size} strokeWidth={1.5} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="flex flex-col items-center justify-center gap-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div style={{ y: profileY }} className="w-48 md:w-64 lg:w-80" variants={itemVariants}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl transform scale-110" />
              <div className="absolute inset-0 bg-ai/10 rounded-full blur-2xl transform scale-125 animate-pulse motion-reduce:animate-none" />
              <img
                src={`${import.meta.env.BASE_URL}assets/images/profile.jpg`}
                alt="Hen Benoish"
                className="relative w-full h-auto rounded-full border-4 border-primary/30 shadow-2xl"
              />
            </div>
          </motion.div>

          <motion.div style={{ y: contentY }} className="text-center flex-1" variants={itemVariants}>
            <motion.p variants={itemVariants} className="text-primary text-lg md:text-xl mb-4 font-mono">
              {t('hero.greeting')}
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-dark-text mb-4"
            >
              {t('hero.name')}
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-card/80 border border-green-500/30 text-xs font-mono text-green-400 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              {t('hero.ciBadge')}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-6">
              {badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <span
                    key={badge.key}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all ${
                      badge.highlight
                        ? 'bg-ai/10 border border-ai/40 text-ai-light hover:border-ai hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] animate-shimmer motion-reduce:animate-none'
                        : 'bg-dark-card border border-primary/30 text-primary hover:border-primary hover:shadow-[0_0_15px_rgba(0,217,255,0.5)]'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{t(`hero.${badge.key}`)}</span>
                  </span>
                );
              })}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-2 mb-8 max-w-3xl mx-auto"
            >
              {aiKeywords.map((keyword, i) => (
                <motion.span
                  key={keyword}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.05 }}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-dark-surface border border-ai/20 text-ai-light/80"
                >
                  {keyword}
                </motion.span>
              ))}
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-dark-muted text-lg md:text-xl mb-12 max-w-2xl mx-auto font-mono"
            >
              {displayedText}
              {!reducedMotion && <span className="animate-pulse text-primary">|</span>}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 md:mb-24"
            >
              <button
                onClick={() => scrollToSection('#ai')}
                className="px-8 py-3 bg-ai text-white font-semibold rounded-lg hover:bg-ai-light transition-all hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:scale-105 motion-reduce:hover:scale-100"
              >
                {t('nav.ai')}
              </button>
              <button
                onClick={() => scrollToSection('#projects')}
                className="px-8 py-3 bg-primary text-dark-bg font-semibold rounded-lg hover:bg-primary-light transition-all hover:shadow-[0_0_20px_rgba(0,217,255,0.6)] hover:scale-105 motion-reduce:hover:scale-100"
              >
                {t('hero.cta1')}
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all hover:scale-105 motion-reduce:hover:scale-100"
              >
                {t('hero.cta2')}
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <button
          onClick={() => scrollToSection('#about')}
          className="flex flex-col items-center text-dark-muted hover:text-primary transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-sm mb-2">{t('hero.scroll')}</span>
          <ChevronDown className="animate-bounce motion-reduce:animate-none" size={24} />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;

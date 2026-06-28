import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import BeforeAfter from './BeforeAfter';
import {
  Bot,
  Workflow,
  Wrench,
  Brain,
  Terminal,
  User,
  Sparkles,
} from 'lucide-react';

const INITIATIVE_KEYS = ['factory', 'agents', 'workflow', 'tools'] as const;
const INITIATIVE_ICONS = [Brain, Bot, Workflow, Wrench];

const SCENE_KEYS = ['scene1', 'scene2', 'scene3'] as const;
type Phase = 'user' | 'thinking' | 'agent' | 'done';

const AiFocus = () => {
  const { t } = useTranslation();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('user');
  const [displayed, setDisplayed] = useState('');

  const keywords = t('hero.aiKeywords').split('·').map((k) => k.trim());
  const sceneKey = SCENE_KEYS[sceneIndex];

  const userText = t(`ai.${sceneKey}User`);
  const agentText = t(`ai.${sceneKey}Gherkin`);
  const doneText = t(`ai.${sceneKey}Done`);

  const activeText =
    phase === 'user' ? userText : phase === 'agent' ? agentText : '';

  useEffect(() => {
    if (phase === 'thinking' || phase === 'done') return;

    let charIndex = 0;
    setDisplayed('');
    const typeTimer = setInterval(() => {
      if (charIndex < activeText.length) {
        setDisplayed(activeText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeTimer);
      }
    }, phase === 'agent' ? 18 : 32);

    return () => clearInterval(typeTimer);
  }, [activeText, phase, sceneIndex]);

  useEffect(() => {
    if (phase === 'user' && displayed.length === userText.length && userText.length > 0) {
      const t1 = setTimeout(() => setPhase('thinking'), 600);
      return () => clearTimeout(t1);
    }
    if (phase === 'agent' && displayed.length === agentText.length && agentText.length > 0) {
      const t2 = setTimeout(() => setPhase('done'), 500);
      return () => clearTimeout(t2);
    }
  }, [displayed, phase, userText, agentText]);

  useEffect(() => {
    if (phase === 'thinking') {
      const t = setTimeout(() => setPhase('agent'), 1400);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') {
      const t = setTimeout(() => {
        setSceneIndex((i) => (i + 1) % SCENE_KEYS.length);
        setPhase('user');
      }, 2800);
      return () => clearTimeout(t);
    }
  }, [phase, sceneIndex]);

  return (
    <section id="ai" className="relative py-20 md:py-32 bg-dark-bg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <ParticleBackground particleCount={40} connectDistance={100} />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-ai/10 rounded-full blur-[120px] animate-pulse motion-reduce:animate-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] animate-pulse motion-reduce:animate-none" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #A855F7 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ai/10 border border-ai/30 text-ai-light text-sm font-mono mb-4">
            <Sparkles size={16} />
            AI · LLM · Agents
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-text mb-4">
            {t('ai.title')}
          </h2>
          <p className="text-dark-muted text-lg max-w-3xl mx-auto">
            {t('ai.subtitle')}
          </p>
        </motion.div>

        <div className="relative mb-14 overflow-hidden mask-fade-edges">
          <div className="flex animate-marquee whitespace-nowrap gap-3">
            {[...keywords, ...keywords].map((keyword, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dark-card border border-ai/25 text-ai-light text-sm font-mono shrink-0 hover:border-ai/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all"
              >
                <Sparkles size={12} />
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-ai/30 bg-dark-card overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.12)]"
          >
            <div className="flex items-center gap-2 px-4 py-3 bg-dark-surface border-b border-ai/20">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-dark-muted text-xs font-mono ms-2 flex items-center gap-1.5">
                <Terminal size={12} className="text-ai" />
                {t('ai.terminalLabel')}
              </span>
            </div>

            <div className="p-5 font-mono text-xs sm:text-sm min-h-[280px] space-y-4">
              <p className="text-dark-muted text-[11px] border-b border-dark-border pb-3">
                {t('ai.terminalHeader')}
              </p>

              {/* Manual tester input */}
              <div>
                <div className="flex items-center gap-2 text-primary mb-1.5">
                  <User size={13} />
                  <span className="text-[11px] uppercase tracking-wide">
                    {t('ai.terminalUserLabel')}
                  </span>
                </div>
                <p className="text-dark-text ps-5 leading-relaxed whitespace-pre-wrap">
                  {phase === 'user' ? (
                    <>
                      &ldquo;{displayed}
                      <span className="animate-pulse text-primary">|</span>&rdquo;
                    </>
                  ) : (
                    <>&ldquo;{userText}&rdquo;</>
                  )}
                </p>
              </div>

              {/* Agent thinking / response */}
              {(phase === 'thinking' || phase === 'agent' || phase === 'done') && (
                <div>
                  <div className="flex items-center gap-2 text-ai-light mb-1.5">
                    <Bot size={13} />
                    <span className="text-[11px] uppercase tracking-wide">
                      {t('ai.terminalAgentLabel')}
                    </span>
                  </div>

                  {phase === 'thinking' && (
                    <p className="text-ai/80 ps-5 animate-pulse">{t('ai.terminalThinking')}</p>
                  )}

                  {(phase === 'agent' || phase === 'done') && (
                    <pre className="text-ai-light/90 ps-5 leading-relaxed whitespace-pre-wrap font-mono text-[11px] sm:text-xs">
                      {phase === 'agent' ? (
                        <>
                          {displayed}
                          <span className="animate-pulse text-ai">▊</span>
                        </>
                      ) : (
                        agentText
                      )}
                    </pre>
                  )}
                </div>
              )}

              {/* Success sync line */}
              {phase === 'done' && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400/90 ps-5 pt-1"
                >
                  {doneText}
                </motion.p>
              )}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INITIATIVE_KEYS.map((key, index) => {
              const Icon = INITIATIVE_ICONS[index];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group p-5 rounded-xl bg-dark-card border border-dark-border hover:border-ai/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)] transition-all"
                >
                  <Icon
                    size={24}
                    className="text-ai mb-3 group-hover:scale-110 transition-transform"
                  />
                  <h3 className="text-dark-text font-semibold mb-2">
                    {t(`ai.initiatives.${key}.title`)}
                  </h3>
                  <p className="text-dark-muted text-sm leading-relaxed">
                    {t(`ai.initiatives.${key}.description`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <BeforeAfter />
      </div>
    </section>
  );
};

export default AiFocus;

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Sparkles, Coffee, Smartphone, GitBranch, FileText } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SATELLITES = [
  { name: 'Java', icon: Coffee, angle: -90, color: '#f59e0b' },
  { name: 'Appium', icon: Smartphone, angle: -18, color: '#00D9FF' },
  { name: 'Azure DevOps', icon: GitBranch, angle: 54, color: '#0078D4' },
  { name: 'Cucumber', icon: FileText, angle: 126, color: '#22c55e' },
  { name: 'Claude Code', icon: Sparkles, angle: 198, color: '#A855F7' },
];

const SIZE = 520;
const CENTER = SIZE / 2;
const ORBIT = 195;

const SkillsConstellation = () => {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16 hidden lg:block"
    >
      <p className="text-center text-dark-muted text-sm font-mono mb-10">{t('constellation.subtitle')}</p>

      <div className="relative mx-auto" style={{ width: SIZE, height: SIZE }}>
        <div
          className="absolute rounded-full border border-ai/10 pointer-events-none"
          style={{ inset: 0 }}
        />
        <div
          className="absolute rounded-full border border-primary/10 border-dashed pointer-events-none"
          style={{ inset: 60 }}
        />

        <motion.div
          className="absolute z-20 flex flex-col items-center justify-center rounded-full bg-ai/10 border-2 border-ai/50 shadow-[0_0_40px_rgba(168,85,247,0.25)]"
          style={{
            width: 96,
            height: 96,
            left: CENTER - 48,
            top: CENTER - 48,
          }}
          animate={
            reducedMotion
              ? {}
              : { boxShadow: ['0 0 30px rgba(168,85,247,0.2)', '0 0 50px rgba(168,85,247,0.35)', '0 0 30px rgba(168,85,247,0.2)'] }
          }
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles size={28} className="text-ai-light mb-1" />
          <span className="text-[10px] font-mono font-bold text-ai-light">AI</span>
        </motion.div>

        {SATELLITES.map(({ name, icon: Icon, angle, color }) => {
          const rad = (angle * Math.PI) / 180;
          const x = CENTER + Math.cos(rad) * ORBIT;
          const y = CENTER + Math.sin(rad) * ORBIT;

          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.abs(angle) / 360 }}
              className="absolute z-10 w-[108px]"
              style={{
                left: x,
                top: y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className="flex flex-col items-center gap-1.5 px-2 py-2.5 rounded-xl bg-dark-card border shadow-lg"
                style={{ borderColor: `${color}45`, color }}
              >
                <Icon size={20} />
                <span className="text-dark-text text-[10px] font-mono text-center leading-tight">{name}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SkillsConstellation;

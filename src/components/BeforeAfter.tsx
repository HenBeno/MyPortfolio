import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const BEFORE_ITEMS = ['before1', 'before2', 'before3', 'before4'] as const;
const AFTER_ITEMS = ['after1', 'after2', 'after3', 'after4'] as const;

const BeforeAfter = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-6xl mx-auto mt-12"
    >
      <h3 className="text-center text-xl font-bold text-dark-text mb-8">{t('beforeAfter.title')}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-dark-bg border border-dark-border items-center justify-center text-primary">
          <ArrowRight size={18} className="rtl:rotate-180" />
        </div>

        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
          <p className="text-red-400 font-mono text-xs uppercase tracking-widest mb-4">{t('beforeAfter.beforeLabel')}</p>
          <ul className="space-y-3">
            {BEFORE_ITEMS.map((key, i) => (
              <motion.li
                key={key}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 text-dark-muted text-sm"
              >
                <X size={16} className="text-red-400 shrink-0 mt-0.5" />
                {t(`beforeAfter.${key}`)}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-ai/30 bg-ai/5 p-6 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
          <p className="text-ai-light font-mono text-xs uppercase tracking-widest mb-4">{t('beforeAfter.afterLabel')}</p>
          <ul className="space-y-3">
            {AFTER_ITEMS.map((key, i) => (
              <motion.li
                key={key}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 text-dark-text text-sm"
              >
                <Check size={16} className="text-ai shrink-0 mt-0.5" />
                {t(`beforeAfter.${key}`)}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default BeforeAfter;

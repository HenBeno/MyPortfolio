import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

const MetricCounter = ({
  target,
  suffix = '',
  label,
  delay,
}: {
  target: number;
  suffix?: string;
  label: string;
  delay: number;
}) => {
  const { ref, count } = useAnimatedCounter(target);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="text-center px-4"
    >
      <p className="text-3xl md:text-4xl font-bold text-primary font-mono tabular-nums">
        {count}
        {suffix}
      </p>
      <p className="text-dark-muted text-xs md:text-sm mt-1 font-mono">{label}</p>
    </motion.div>
  );
};

const ImpactMetrics = () => {
  const { t } = useTranslation();

  return (
    <section className="relative py-10 md:py-12 bg-dark-surface border-y border-dark-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-4xl mx-auto items-center">
          <MetricCounter target={5} suffix="+" label={t('metrics.years')} delay={0} />
          <MetricCounter target={3} label={t('metrics.organizations')} delay={0.1} />
          <MetricCounter target={2} label={t('metrics.frameworks')} delay={0.2} />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="text-center px-4 col-span-2 md:col-span-1"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ai/10 border border-ai/40 text-ai-light text-sm font-mono font-semibold">
              <Sparkles size={16} />
              {t('metrics.aiFactory')}
            </span>
            <p className="text-dark-muted text-xs md:text-sm mt-2 font-mono">{t('metrics.aiFactoryLabel')}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;

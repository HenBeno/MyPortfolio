import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { useRTL } from '../hooks/useRTL';

const Experience = () => {
  const { t, i18n } = useTranslation();
  const { isRTL } = useRTL();

  const experiences = [
    { key: 'leumi', isCurrent: true },
    { key: 'intelLead', isCurrent: false },
    { key: 'intelDev', isCurrent: false },
    { key: 'taldor', isCurrent: false },
    { key: 'brinks', isCurrent: false },
  ];

  const descriptionKeys = ['description1', 'description2', 'description3', 'description4'] as const;

  return (
    <section id="experience" className="py-20 md:py-32 bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-dark-text mb-16 text-center"
        >
          {t('experience.title')}
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute top-0 bottom-0 left-8 w-0.5 bg-primary/30 rtl:left-auto rtl:right-8" />

            {experiences.map((exp, index) => (
              <div key={exp.key} className="relative mb-12 pl-20 rtl:pl-0 rtl:pr-20 last:mb-0">
                <div className="absolute top-2 left-0 w-16 h-16 rounded-full bg-dark-card border-4 border-primary flex items-center justify-center rtl:left-auto rtl:right-0">
                  <Briefcase className="text-primary" size={24} />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-primary/50 transition-all"
                >
                  {exp.isCurrent && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">
                        {t('experience.current')}
                      </span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-dark-text mb-2">
                    {t(`experience.${exp.key}.title`)}
                  </h3>
                  <h4 className="text-xl text-primary mb-1">
                    {t(`experience.${exp.key}.company`)}
                  </h4>
                  {i18n.exists(`experience.${exp.key}.companySub`) &&
                    t(`experience.${exp.key}.companySub`) && (
                      <p className="text-dark-muted text-sm mb-3">
                        {t(`experience.${exp.key}.companySub`)}
                      </p>
                    )}
                  {!i18n.exists(`experience.${exp.key}.companySub`) && (
                    <div className="mb-3" />
                  )}
                  <div className="flex items-center gap-2 text-dark-muted mb-4">
                    <Calendar size={16} />
                    <span>{t(`experience.${exp.key}.period`)}</span>
                  </div>
                  <div className="space-y-3 text-dark-muted leading-relaxed">
                    {descriptionKeys.map((descKey) => {
                      const fullKey = `experience.${exp.key}.${descKey}`;
                      if (!i18n.exists(fullKey)) return null;
                      const text = t(fullKey);
                      if (!text) return null;
                      const isAiDesc = descKey === 'description4';
                      return (
                        <p
                          key={descKey}
                          className={isAiDesc ? 'text-ai-light/90 border-s-2 border-ai/40 ps-3 rtl:border-s-0 rtl:border-e-2 rtl:ps-0 rtl:pe-3' : undefined}
                        >
                          {text}
                        </p>
                      );
                    })}
                    <p className="pt-2">
                      <span className="font-medium text-dark-text">
                        {t(`experience.${exp.key}.technologiesLabel`)}{' '}
                      </span>
                      <span className="text-sm opacity-90">
                        {t(`experience.${exp.key}.technologies`)}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

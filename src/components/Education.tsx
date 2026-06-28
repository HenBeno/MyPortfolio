import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { useRTL } from '../hooks/useRTL';

const Education = () => {
  const { t } = useTranslation();
  const { isRTL } = useRTL();

  const educationItems = ['elevation', 'itsafe', 'ort'];

  return (
    <section id="education" className="py-20 md:py-32 bg-dark-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-dark-text mb-16 text-center"
        >
          {t('education.title')}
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

            {educationItems.map((key, index) => (
              <div key={key} className="relative mb-12 pl-20 rtl:pl-0 rtl:pr-20 last:mb-0">
                <div className="absolute top-2 left-0 w-16 h-16 rounded-full bg-dark-card border-4 border-primary flex items-center justify-center rtl:left-auto rtl:right-0">
                  <GraduationCap className="text-primary" size={24} />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-primary/50 transition-all"
                >
                  <h3 className="text-2xl font-bold text-dark-text mb-2">
                    {t(`education.${key}.degree`)}
                  </h3>
                  <h4 className="text-xl text-primary mb-3">
                    {t(`education.${key}.school`)}
                  </h4>
                  <div className="flex items-center gap-2 text-dark-muted mb-4">
                    <Calendar size={16} />
                    <span>{t(`education.${key}.period`)}</span>
                  </div>
                  <p className="text-dark-muted leading-relaxed">
                    {t(`education.${key}.description`)}
                  </p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;

import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

import {

  Code2,

  TestTube,

  Server,

  Brain,

  Coffee,

  GitBranch,

  Sparkles,

  Workflow,

  Smartphone,

  Database,

  FileText,

  Layers,

} from 'lucide-react';

import TechLogosStrip from './TechLogosStrip';
import SkillsConstellation from './SkillsConstellation';



const Skills = () => {

  const { t } = useTranslation();



  const skillCategories = [

    {

      key: 'ai',

      icon: Sparkles,

      color: 'text-ai-light',

      highlighted: true,

      skills: [

        { name: 'Claude Code', icon: Brain },

        { name: 'Cursor', icon: Sparkles },

        { name: 'AI Agents', icon: Brain },

        { name: 'Skills', icon: Layers },

        { name: 'Prompt Engineering', icon: FileText },

        { name: 'LLM Integration', icon: Brain },

        { name: 'Workflow Design', icon: Workflow },

        { name: 'AI QA Factory', icon: Sparkles },

      ],

    },

    {

      key: 'languages',

      icon: Code2,

      color: 'text-blue-400',

      skills: [

        { name: 'Java', icon: Coffee },

        { name: 'TypeScript', icon: Code2 },

        { name: 'Python', icon: Code2 },

        { name: 'Bash', icon: Code2 },

      ],

    },

    {

      key: 'automation',

      icon: TestTube,

      color: 'text-cyan-400',

      skills: [

        { name: 'Appium', icon: Smartphone },

        { name: 'WebdriverIO', icon: TestTube },

        { name: 'Selenium', icon: TestTube },

        { name: 'Cucumber', icon: FileText },

        { name: 'JUnit 5', icon: FileText },

        { name: 'Maven', icon: Workflow },

        { name: 'Rest Assured', icon: Database },

      ],

    },

    {

      key: 'mobile',

      icon: Smartphone,

      color: 'text-green-400',

      skills: [

        { name: 'Android', icon: Smartphone },

        { name: 'iOS', icon: Smartphone },

        { name: 'Perfecto Mobile', icon: Smartphone },

      ],

    },

    {

      key: 'devops',

      icon: Server,

      color: 'text-orange-400',

      skills: [

        { name: 'Azure DevOps', icon: GitBranch },

        { name: 'Jenkins', icon: Workflow },

        { name: 'Git/Bitbucket', icon: GitBranch },

        { name: 'Pipelines', icon: Workflow },

        { name: 'Parallel Execution', icon: Workflow },

        { name: 'Retry Logic', icon: Workflow },

        { name: 'Linux', icon: Server },

      ],

    },

    {

      key: 'management',

      icon: FileText,

      color: 'text-yellow-400',

      skills: [

        { name: 'Jira', icon: FileText },

        { name: 'Xray', icon: FileText },

        { name: 'Extent Reports', icon: FileText },

        { name: 'ReportPortal', icon: FileText },

        { name: 'TFS', icon: FileText },

      ],

    },

    {

      key: 'emerging',

      icon: Layers,

      color: 'text-purple-400',

      skills: [

        { name: 'Architecture', icon: Layers },

        { name: 'Design Patterns', icon: Layers },

        { name: 'Scalability', icon: Server },

        { name: 'DB2', icon: Database },

        { name: 'MongoDB', icon: Database },

        { name: 'Agile / SAFe', icon: FileText },

      ],

    },

  ];



  return (

    <section id="skills" className="py-20 md:py-32 bg-dark-surface">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <motion.h2

          initial={{ opacity: 0, y: 20 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          transition={{ duration: 0.5 }}

          className="text-4xl md:text-5xl font-bold text-dark-text mb-4 text-center"

        >

          {t('skills.title')}

        </motion.h2>

        <motion.p

          initial={{ opacity: 0, y: 20 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          transition={{ duration: 0.5, delay: 0.1 }}

          className="text-dark-muted text-center mb-8 text-lg"

        >

          {t('skills.description')}

        </motion.p>



        <motion.div

          initial={{ opacity: 0, y: 10 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          transition={{ duration: 0.5, delay: 0.15 }}

          className="mb-14"

        >

          <TechLogosStrip title={t('skills.toolsStrip')} />

        </motion.div>



        <SkillsConstellation />



        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {skillCategories.map((category, categoryIndex) => {

            const CategoryIcon = category.icon;

            const isAi = category.highlighted;

            return (

              <motion.div

                key={category.key}

                initial={{ opacity: 0, y: 20 }}

                whileInView={{ opacity: 1, y: 0 }}

                viewport={{ once: true }}

                transition={{ duration: 0.5, delay: categoryIndex * 0.08 }}

                className={`rounded-lg p-6 transition-all ${

                  isAi

                    ? 'bg-ai/5 border-2 border-ai/40 hover:border-ai/70 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] md:col-span-2 lg:col-span-3'

                    : 'bg-dark-card border border-dark-border hover:border-primary/50'

                }`}

              >

                <div className="flex items-center gap-3 mb-4">

                  <CategoryIcon className={category.color} size={24} />

                  <h3 className="text-xl font-bold text-dark-text">

                    {t(`skills.${category.key}`)}

                  </h3>

                  {isAi && (

                    <span className="ms-auto px-2 py-0.5 text-xs font-mono rounded bg-ai/20 text-ai-light border border-ai/30">

                      AI

                    </span>

                  )}

                </div>

                <div className="flex flex-wrap gap-3">

                  {category.skills.map((skill, skillIndex) => {

                    const SkillIcon = skill.icon;

                    return (

                      <span

                        key={skillIndex}

                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${

                          isAi

                            ? 'bg-dark-bg border border-ai/25 text-dark-text hover:border-ai hover:text-ai-light'

                            : 'bg-dark-bg border border-dark-border text-dark-text hover:border-primary hover:text-primary'

                        }`}

                      >

                        <SkillIcon size={16} />

                        {skill.name}

                      </span>

                    );

                  })}

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>

  );

};



export default Skills;


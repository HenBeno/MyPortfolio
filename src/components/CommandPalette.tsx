import { useEffect, useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Home,
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  Layers,
  FolderOpen,
  Mail,
  Download,
  Languages,
  MessageCircle,
} from 'lucide-react';

const CV_URL = `${import.meta.env.BASE_URL}assets/Hen Benoish CV 2025.docx`;

interface Command {
  id: string;
  labelKey: string;
  icon: typeof Home;
  action: () => void;
  group: 'nav' | 'action';
}

const CommandPalette = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
    setQuery('');
  }, []);

  const commands: Command[] = useMemo(
    () => [
      { id: 'home', labelKey: 'nav.home', icon: Home, action: () => scrollTo('#home'), group: 'nav' },
      { id: 'about', labelKey: 'nav.about', icon: User, action: () => scrollTo('#about'), group: 'nav' },
      { id: 'ai', labelKey: 'nav.ai', icon: Sparkles, action: () => scrollTo('#ai'), group: 'nav' },
      { id: 'experience', labelKey: 'nav.experience', icon: Briefcase, action: () => scrollTo('#experience'), group: 'nav' },
      { id: 'education', labelKey: 'nav.education', icon: GraduationCap, action: () => scrollTo('#education'), group: 'nav' },
      { id: 'skills', labelKey: 'nav.skills', icon: Layers, action: () => scrollTo('#skills'), group: 'nav' },
      { id: 'projects', labelKey: 'nav.projects', icon: FolderOpen, action: () => scrollTo('#projects'), group: 'nav' },
      { id: 'contact', labelKey: 'nav.contact', icon: Mail, action: () => scrollTo('#contact'), group: 'nav' },
      {
        id: 'cv',
        labelKey: 'commandPalette.downloadCv',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = CV_URL;
          a.download = 'Hen Benoish CV 2025.docx';
          a.click();
          setOpen(false);
        },
        group: 'action',
      },
      {
        id: 'whatsapp',
        labelKey: 'commandPalette.whatsapp',
        icon: MessageCircle,
        action: () => {
          window.open('https://wa.me/972549478111', '_blank');
          setOpen(false);
        },
        group: 'action',
      },
      {
        id: 'lang',
        labelKey: 'commandPalette.switchLang',
        icon: Languages,
        action: () => {
          i18n.changeLanguage(i18n.language === 'en' ? 'he' : 'en');
          setOpen(false);
        },
        group: 'action',
      },
    ],
    [scrollTo, i18n]
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return commands;
    return commands.filter((c) => t(c.labelKey).toLowerCase().includes(q));
  }, [commands, query, t]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery('');
      }
      if (!open) return;
      if (e.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, filtered.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      }
      if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        filtered[selected].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selected]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex fixed bottom-6 end-6 z-40 items-center gap-2 px-3 py-2 rounded-lg bg-dark-card border border-dark-border text-dark-muted text-xs font-mono hover:border-primary/50 hover:text-primary transition-colors shadow-lg"
        aria-label={t('commandPalette.open')}
      >
        <Search size={14} />
        <span>{t('commandPalette.shortcut')}</span>
        <kbd className="px-1.5 py-0.5 rounded bg-dark-surface border border-dark-border text-[10px]">Ctrl+K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.15 }}
              className="fixed top-[15%] left-1/2 -translate-x-1/2 z-[101] w-full max-w-lg mx-4 bg-dark-card border border-dark-border rounded-xl shadow-2xl overflow-hidden"
              role="dialog"
              aria-label={t('commandPalette.title')}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-dark-border">
                <Search size={18} className="text-dark-muted shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('commandPalette.placeholder')}
                  className="flex-1 bg-transparent text-dark-text outline-none text-sm font-mono placeholder:text-dark-muted"
                />
                <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-dark-surface border border-dark-border text-[10px] text-dark-muted">ESC</kbd>
              </div>
              <ul className="max-h-72 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <li className="px-4 py-6 text-center text-dark-muted text-sm">{t('commandPalette.noResults')}</li>
                ) : (
                  filtered.map((cmd, i) => {
                    const Icon = cmd.icon;
                    return (
                      <li key={cmd.id}>
                        <button
                          onClick={cmd.action}
                          onMouseEnter={() => setSelected(i)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                            i === selected ? 'bg-primary/10 text-primary' : 'text-dark-text hover:bg-dark-surface'
                          }`}
                        >
                          <Icon size={16} className="shrink-0" />
                          <span>{t(cmd.labelKey)}</span>
                          {cmd.group === 'action' && (
                            <span className="ms-auto text-[10px] font-mono text-dark-muted uppercase">{t('commandPalette.action')}</span>
                          )}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;

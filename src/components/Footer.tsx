import { useState, useRef, KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Code2, Zap, Layers, Terminal } from 'lucide-react';

const CV_URL = `${import.meta.env.BASE_URL}assets/Hen Benoish CV 2025.docx`;

const Footer = () => {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'in' | 'out'; text: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const stack = [
    { name: 'React', icon: Code2 },
    { name: 'Vite', icon: Zap },
    { name: 'Tailwind', icon: Layers },
  ];

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory: { type: 'in' | 'out'; text: string }[] = [
      ...history,
      { type: 'in', text: `> ${cmd}` },
    ];

    let output = '';
    switch (trimmed) {
      case 'help':
        output = t('terminal.help');
        break;
      case 'cv':
      case 'resume':
        window.open(CV_URL, '_blank');
        output = t('terminal.cv');
        break;
      case 'contact':
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        output = t('terminal.contact');
        break;
      case 'about':
        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        output = t('terminal.about');
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case '':
        setInput('');
        return;
      default:
        output = t('terminal.unknown', { cmd: trimmed });
    }

    setHistory([...newHistory, { type: 'out', text: output }]);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') runCommand(input);
  };

  return (
    <footer className="py-8 bg-dark-bg border-t border-dark-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-lg mx-auto mb-8 rounded-lg border border-dark-border bg-dark-card overflow-hidden cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center gap-2 px-3 py-2 bg-dark-surface border-b border-dark-border">
            <Terminal size={12} className="text-primary" />
            <span className="text-[10px] font-mono text-dark-muted">{t('terminal.label')}</span>
          </div>
          <div className="p-3 font-mono text-xs min-h-[80px] max-h-[140px] overflow-y-auto">
            {history.length === 0 && (
              <p className="text-dark-muted/60">{t('terminal.hint')}</p>
            )}
            {history.map((line, i) => (
              <p
                key={i}
                className={line.type === 'in' ? 'text-primary' : 'text-dark-muted mt-1 whitespace-pre-wrap'}
              >
                {line.text}
              </p>
            ))}
            <div className="flex items-center gap-1 mt-1">
              <span className="text-primary">&gt;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-dark-text outline-none caret-primary"
                aria-label={t('terminal.inputLabel')}
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 mb-4">
          <span className="text-dark-muted text-sm">{t('footer.built')}</span>
          <div className="flex items-center gap-3">
            {stack.map(({ name, icon: Icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-dark-card border border-dark-border text-dark-muted text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
                title={name}
              >
                <Icon size={14} />
                {name}
              </span>
            ))}
          </div>
          <span className="text-dark-muted">❤️ <span>{t('footer.and')}</span> ☕</span>
        </div>
        <p className="text-center text-dark-muted text-sm">
          © 2025 Hen Benoish. <span>{t('footer.rights')}</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

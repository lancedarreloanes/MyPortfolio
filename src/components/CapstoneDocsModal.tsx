import { useEffect } from 'react';
import { BookOpen, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CAPSTONE_DATA } from '../data/portfolioData';
import { CapstoneDocsContent } from './CapstoneDocsSection';

interface CapstoneDocsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CapstoneDocsModal({ open, onClose }: CapstoneDocsModalProps) {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Capstone Full Documentation Reader"
      className="fixed inset-0 z-50 flex flex-col bg-[#F4F8F5] dark:bg-[#030604]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-emerald-800/20 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-green-500/25 dark:bg-[#040805]/90">
        <div className="flex items-center gap-2.5 truncate">
          <BookOpen className="h-4 w-4 shrink-0 text-emerald-700 dark:text-[#22C55E]" />
          <span className="truncate font-mono text-xs font-bold tracking-wider text-slate-900 dark:text-white">
            {CAPSTONE_DATA.codename} // DOCUMENTATION READER
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 items-center gap-1.5 border border-emerald-800/25 bg-white px-2.5 font-mono text-[11px] font-semibold text-slate-800 dark:border-green-500/35 dark:bg-black/60 dark:text-green-400"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-emerald-700" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1.5 border border-emerald-700 bg-emerald-700 px-3 font-mono text-xs font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
          >
            <X className="h-3.5 w-3.5" />
            CLOSE
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <CapstoneDocsContent inModal />
        </div>
      </div>
    </div>
  );
}

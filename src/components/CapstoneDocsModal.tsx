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
      className="fixed inset-0 z-50 flex flex-col bg-[#FAF9F6] dark:bg-[#09090B]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 dark:border-white/10 dark:bg-zinc-950/85">
        <div className="flex items-center gap-2.5 truncate">
          <BookOpen className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
          <span className="truncate font-mono text-xs font-semibold text-slate-800 dark:text-zinc-200">
            {CAPSTONE_DATA.codename} · Documentation Reader
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-indigo-600" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-slate-950 px-3 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
            Close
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

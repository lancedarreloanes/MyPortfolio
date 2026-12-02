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
      className="fixed inset-0 z-50 flex flex-col bg-[#FAF8F5] dark:bg-[#070709]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-stone-900/15 bg-white/90 px-4 backdrop-blur-md sm:px-6 dark:border-white/15 dark:bg-[#08080B]/90">
        <div className="flex items-center gap-2.5 truncate">
          <BookOpen className="h-4 w-4 shrink-0 text-red-700 dark:text-red-500" />
          <span className="truncate font-mono text-xs font-bold tracking-wider text-stone-900 dark:text-white">
            {CAPSTONE_DATA.codename} // DOCUMENTATION READER
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 items-center gap-1.5 border border-stone-900/20 bg-white px-2.5 font-mono text-[11px] font-semibold text-stone-800 dark:border-white/20 dark:bg-zinc-950 dark:text-zinc-200"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-red-700" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1.5 border border-red-700 bg-red-700 px-3 font-mono text-xs font-bold text-white dark:border-red-600 dark:bg-red-600"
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

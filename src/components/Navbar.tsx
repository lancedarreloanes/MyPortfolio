import { useState } from 'react';
import { BookOpen, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE_DATA } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Capstone Docs', href: '#capstone-docs' },
  { label: 'All Projects', href: '#projects' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenDocsModal }: { onOpenDocsModal: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-[#FAF9F6]/80 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#09090B]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-300/80 bg-gradient-to-br from-white to-slate-100 font-mono text-xs font-bold text-blue-600 shadow-xs transition-transform group-hover:-translate-y-0.5 dark:border-white/15 dark:from-zinc-800 dark:to-zinc-950 dark:text-sky-400">
            {PROFILE_DATA.brandMark.slice(0, 2)}
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-slate-700 dark:text-zinc-300">
            {PROFILE_DATA.brandMark}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDocsModal}
            className="hidden items-center gap-1.5 rounded-xl border border-blue-600/20 bg-blue-50/90 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:inline-flex dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400/20"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Docs Reader
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 text-xs font-medium text-slate-700 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-white/15 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-[#FAF9F6] px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#09090B]">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200/60 dark:text-zinc-300 dark:hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDocsModal();
              }}
              className="mt-1 flex items-center gap-2 rounded-xl bg-slate-950 px-3 py-2.5 text-left text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
            >
              <Sparkles className="h-4 w-4" />
              Open Full Capstone Docs
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

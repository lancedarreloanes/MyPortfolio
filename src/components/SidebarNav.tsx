import { useState } from 'react';
import { BookOpen, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE_DATA } from '../data/portfolioData';

export interface NavSection {
  num: string;
  label: string;
  id: string;
}

export const SIDEBAR_SECTIONS: NavSection[] = [
  { num: '01', label: 'ABOUT ME', id: 'about' },
  { num: '02', label: 'EXPERIENCE', id: 'experience' },
  { num: '03', label: 'PROJECTS', id: 'projects' },
  { num: '04', label: 'CAPSTONE DOCS', id: 'capstone-docs' },
  { num: '05', label: 'CREDENTIALS', id: 'credentials' },
  { num: '06', label: 'CONTACT', id: 'contact' },
];

interface SidebarNavProps {
  activeId: string;
  onOpenDocsModal: () => void;
}

export function SidebarNav({ activeId, onOpenDocsModal }: SidebarNavProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Fixed Left Sidebar (Desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-emerald-800/20 bg-[#F4F8F5]/95 px-6 py-8 backdrop-blur-md lg:flex dark:border-green-500/20 dark:bg-[#040805]/95">
        <div>
          <a href="#about" className="block group">
            <div className="font-mono text-2xl font-extrabold italic tracking-tight text-emerald-700 transition group-hover:text-emerald-600 dark:text-[#22C55E] dark:group-hover:text-green-400">
              {PROFILE_DATA.sidebarBrand}
            </div>
            <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-widest text-slate-600 uppercase dark:text-zinc-400">
              {PROFILE_DATA.sidebarSubtitle}
            </p>
          </a>

          <div className="my-6 border-t border-emerald-800/20 dark:border-green-500/20" />

          <nav className="space-y-1.5" aria-label="Section Navigation">
            {SIDEBAR_SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`flex items-center gap-3 border-l-2 py-2 pl-3 font-mono text-xs tracking-widest transition-all ${
                    isActive
                      ? 'border-emerald-600 font-bold text-slate-950 dark:border-[#22C55E] dark:text-white'
                      : 'border-transparent text-emerald-800/75 hover:border-emerald-600/40 hover:text-slate-950 dark:text-green-500/65 dark:hover:border-green-400/40 dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="text-[11px] opacity-80">{sec.num}</span>
                  <span>{sec.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 space-y-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-pressed={theme === 'dark'}
              className="flex w-full items-center justify-between border border-emerald-800/25 bg-white px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-slate-800 transition hover:border-emerald-600 dark:border-green-500/30 dark:bg-black/60 dark:text-green-400 dark:hover:border-green-400"
            >
              <span>{theme === 'dark' ? 'THEME // DARK' : 'THEME // LIGHT'}</span>
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-emerald-700" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenDocsModal}
              className="flex w-full items-center justify-between border border-emerald-800/25 bg-emerald-700/10 px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-emerald-800 transition hover:bg-emerald-700/20 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-300 dark:hover:bg-green-500/20"
            >
              <span>FULL DOCS READER</span>
              <BookOpen className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="border-t border-emerald-800/20 pt-4 dark:border-green-500/20">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-emerald-800/80 dark:text-green-500/75">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600 dark:bg-[#22C55E]" />
            <span>{PROFILE_DATA.statusLine}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 border-b border-emerald-800/20 bg-[#F4F8F5]/95 backdrop-blur-md lg:hidden dark:border-green-500/20 dark:bg-[#040805]/95">
        <div className="flex h-14 items-center justify-between px-4">
          <a
            href="#about"
            className="font-mono text-lg font-extrabold italic tracking-tight text-emerald-700 dark:text-[#22C55E]"
          >
            {PROFILE_DATA.sidebarBrand}
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-8 items-center gap-1.5 border border-emerald-800/25 bg-white px-2.5 font-mono text-[11px] font-semibold text-slate-800 dark:border-green-500/30 dark:bg-black/60 dark:text-green-400"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-emerald-700" />
                  <span>DARK</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-8 w-8 items-center justify-center border border-emerald-800/25 bg-white text-slate-800 dark:border-green-500/30 dark:bg-black/60 dark:text-green-400"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-emerald-800/20 bg-[#F4F8F5] px-4 py-3 dark:border-green-500/20 dark:bg-[#040805]">
            <div className="grid grid-cols-2 gap-1.5">
              {SIDEBAR_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`border px-2.5 py-2 font-mono text-[11px] tracking-wider ${
                    activeId === sec.id
                      ? 'border-emerald-600 bg-emerald-600/10 font-bold text-slate-950 dark:border-[#22C55E] dark:bg-green-500/15 dark:text-white'
                      : 'border-emerald-800/20 text-slate-700 dark:border-green-500/20 dark:text-green-400/80'
                  }`}
                >
                  {sec.num} {sec.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDocsModal();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 border border-emerald-700 bg-emerald-700 py-2 font-mono text-xs font-bold text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black"
            >
              <BookOpen className="h-3.5 w-3.5" />
              OPEN FULL DOCS READER
            </button>
          </nav>
        )}
      </header>
    </>
  );
}

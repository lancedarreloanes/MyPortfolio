import { useState } from 'react';
import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE_DATA } from '../data/portfolioData';
import { AkatsukiCloudIcon, MangekyoCrest } from './AkatsukiMotifs';

export interface NavSection {
  num: string;
  label: string;
  jpLabel: string;
  id: string;
}

export const SIDEBAR_SECTIONS: NavSection[] = [
  { num: '01', label: 'ABOUT ME', jpLabel: '私について', id: 'about' },
  { num: '02', label: 'EXPERIENCE', jpLabel: '経歴', id: 'experience' },
  { num: '03', label: 'PROJECTS', jpLabel: '制作実績', id: 'projects' },
  { num: '04', label: 'WRITINGS', jpLabel: '記事', id: 'writings' },
  { num: '05', label: 'CREDENTIALS', jpLabel: '資格・認定', id: 'credentials' },
  { num: '06', label: 'CONTACT', jpLabel: '連絡先', id: 'contact' },
];

interface SidebarNavProps {
  activeId: string;
}

export function SidebarNav({ activeId }: SidebarNavProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Fixed Left Sidebar (Desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-stone-900/15 bg-[#FAF8F5]/95 px-6 py-8 backdrop-blur-md lg:flex dark:border-white/12 dark:bg-[#08080B]/95">
        <div>
          <a href="#about" className="group block">
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] text-red-700 uppercase dark:text-red-500">
              <span className="flex items-center gap-1.5">
                <MangekyoCrest className="h-4 w-4 transition-transform duration-700 group-hover:rotate-180" />
                <span>暁 // 朱</span>
              </span>
              <AkatsukiCloudIcon className="h-5 w-8 opacity-90" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold italic tracking-tight text-stone-950 transition group-hover:text-red-700 dark:text-white dark:group-hover:text-red-400">
              {PROFILE_DATA.sidebarBrand}
            </div>
            <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-widest text-stone-500 uppercase dark:text-zinc-400">
              {PROFILE_DATA.sidebarSubtitle}
            </p>
          </a>

          <div className="my-6 border-t border-stone-900/12 dark:border-white/12" />

          <nav className="space-y-1.5" aria-label="Section Navigation">
            {SIDEBAR_SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`group flex items-center justify-between border-l-2 py-2 pl-3 font-mono text-xs tracking-wider transition-all ${
                    isActive
                      ? 'border-red-700 bg-red-700/6 font-bold text-stone-950 dark:border-red-500 dark:bg-red-600/10 dark:text-white'
                      : 'border-transparent text-stone-600 hover:border-red-700/40 hover:text-stone-950 dark:text-zinc-400 dark:hover:border-red-500/40 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`text-[11px] ${
                        isActive
                          ? 'text-red-700 dark:text-red-500'
                          : 'text-stone-400 group-hover:text-red-700 dark:text-zinc-500 dark:group-hover:text-red-400'
                      }`}
                    >
                      {sec.num}
                    </span>
                    <span>{sec.label}</span>
                  </span>
                  <span className="text-[9px] text-stone-400 opacity-75 dark:text-zinc-600">
                    {sec.jpLabel}
                  </span>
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
              className="flex w-full items-center justify-between border border-stone-900/20 bg-white px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-stone-800 transition hover:border-red-700 dark:border-white/20 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-red-500"
            >
              <span>{theme === 'dark' ? 'THEME // AKATSUKI' : 'THEME // WASHI'}</span>
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-red-700" />
              )}
            </button>

            <a
              href={PROFILE_DATA.socials.resumeUrl ?? '/Lance_Darrel_Haber_Resume.pdf'}
              download="Lance_Darrel_Haber_Resume.pdf"
              className="flex w-full items-center justify-between border border-red-700/40 bg-red-700/8 px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-red-800 transition hover:bg-red-700 hover:text-white dark:border-red-500/40 dark:bg-red-600/12 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
            >
              <span>DOWNLOAD RESUME</span>
              <ArrowDownToLine className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="border-t border-stone-900/12 pt-4 dark:border-white/12">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-stone-500 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-700 shadow-[0_0_8px_#dc2626] dark:bg-red-500" />
            <span>{PROFILE_DATA.statusLine}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 border-b border-stone-900/15 bg-[#FAF8F5]/95 backdrop-blur-md lg:hidden dark:border-white/12 dark:bg-[#08080B]/95">
        <div className="flex h-14 items-center justify-between px-4">
          <a
            href="#about"
            className="font-mono text-lg font-extrabold italic tracking-tight text-stone-950 dark:text-white"
          >
            <span className="text-red-700 dark:text-red-500">//</span> {PROFILE_DATA.sidebarBrand}
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-8 items-center gap-1.5 border border-stone-900/20 bg-white px-2.5 font-mono text-[11px] font-semibold text-stone-800 dark:border-white/20 dark:bg-zinc-950 dark:text-zinc-200"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-red-700" />
                  <span>DARK</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-8 w-8 items-center justify-center border border-stone-900/20 bg-white text-stone-800 dark:border-white/20 dark:bg-zinc-950 dark:text-zinc-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-stone-900/15 bg-[#FAF8F5] px-4 py-3 dark:border-white/12 dark:bg-[#08080B]">
            <div className="grid grid-cols-2 gap-1.5">
              {SIDEBAR_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`border px-2.5 py-2 font-mono text-[11px] tracking-wider ${
                    activeId === sec.id
                      ? 'border-red-700 bg-red-700/10 font-bold text-stone-950 dark:border-red-500 dark:bg-red-600/15 dark:text-white'
                      : 'border-stone-900/15 text-stone-700 dark:border-white/15 dark:text-zinc-300'
                  }`}
                >
                  {sec.num} {sec.label}
                </a>
              ))}
            </div>
            <a
              href={PROFILE_DATA.socials.resumeUrl ?? '/Lance_Darrel_Haber_Resume.pdf'}
              download="Lance_Darrel_Haber_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex w-full items-center justify-center gap-2 border border-red-700 bg-red-700 py-2 font-mono text-xs font-bold text-white dark:border-red-600 dark:bg-red-600"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              DOWNLOAD RESUME
            </a>
          </nav>
        )}
      </header>
    </>
  );
}

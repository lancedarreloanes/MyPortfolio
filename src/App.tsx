import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AnimeAtmosphere } from './components/AnimeAtmosphere';
import { SIDEBAR_SECTIONS, SidebarNav } from './components/SidebarNav';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WritingsSection } from './components/WritingsSection';
import { CapstoneDocsModal } from './components/CapstoneDocsModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [docsModalOpen, setDocsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const ids = SIDEBAR_SECTIONS.map((s) => s.id);
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      // If near the very bottom of the page, highlight the final section (contact)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      // Pick the last section whose top has crossed the upper third of the viewport.
      // Works reliably for both very tall sections (#about, #projects) and short ones.
      const triggerY = Math.max(140, window.innerHeight * 0.3);
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('hashchange', onScrollOrResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('hashchange', onScrollOrResize);
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#FAF8F5] bg-grid-pattern text-stone-900 transition-colors duration-300 dark:bg-[#070709] dark:text-zinc-100">
        <AnimeAtmosphere />

        <SidebarNav activeId={activeSection} onOpenDocsModal={() => setDocsModalOpen(true)} />

        <div className="relative z-10 lg:pl-64">
          <main className="mx-auto max-w-6xl px-4 sm:px-8">
            <AboutSection onOpenDocsModal={() => setDocsModalOpen(true)} />
            <ExperienceSection />
            <ProjectsSection onOpenDocsModal={() => setDocsModalOpen(true)} />
            <WritingsSection />
            <CertificationsSection />
            <ContactFooter />
          </main>
        </div>

        <CapstoneDocsModal open={docsModalOpen} onClose={() => setDocsModalOpen(false)} />
      </div>
    </ThemeProvider>
  );
}

export default App;

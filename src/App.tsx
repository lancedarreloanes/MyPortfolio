import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { SIDEBAR_SECTIONS, SidebarNav } from './components/SidebarNav';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CapstoneDocsSection } from './components/CapstoneDocsSection';
import { CapstoneDocsModal } from './components/CapstoneDocsModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [docsModalOpen, setDocsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const ids = SIDEBAR_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#F4F8F5] bg-grid-pattern text-slate-900 transition-colors duration-300 dark:bg-[#030604] dark:text-zinc-100">
        <div aria-hidden="true" className="ambient-hero-glow pointer-events-none fixed inset-0" />

        <SidebarNav activeId={activeSection} onOpenDocsModal={() => setDocsModalOpen(true)} />

        <div className="relative lg:pl-64">
          <main className="mx-auto max-w-6xl px-4 sm:px-8">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <CapstoneDocsSection onOpenDocsModal={() => setDocsModalOpen(true)} />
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

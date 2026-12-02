import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { CapstoneDocsSection } from './components/CapstoneDocsSection';
import { CapstoneDocsModal } from './components/CapstoneDocsModal';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [docsModalOpen, setDocsModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-slate-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
        <Navbar onOpenDocsModal={() => setDocsModalOpen(true)} />
        <main>
          <HeroSection onOpenDocsModal={() => setDocsModalOpen(true)} />
          <WhatIDoSection />
          <CapstoneDocsSection onOpenDocsModal={() => setDocsModalOpen(true)} />
          <ProjectsSection />
          <CertificationsSection />
        </main>
        <ContactFooter />
        <CapstoneDocsModal open={docsModalOpen} onClose={() => setDocsModalOpen(false)} />
      </div>
    </ThemeProvider>
  );
}

export default App;

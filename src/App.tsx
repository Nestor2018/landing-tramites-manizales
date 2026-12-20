import { useEffect } from 'react';
import { FaqAccordion } from './components/FaqAccordion';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NationalCoverage } from './components/NationalCoverage';
import { ProcessSteps } from './components/ProcessSteps';
import { ServicesGrid } from './components/ServicesGrid';
import { initPageEngagementTracking } from './utils/tracking';

export function App() {
  useEffect(() => initPageEngagementTracking(), []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <NationalCoverage />
        <ProcessSteps />
        <FaqAccordion />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

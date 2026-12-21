import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/home/HeroSection';
import { PhilosophyBanner } from '../components/home/PhilosophyBanner';
import { SelectedWork } from '../components/home/SelectedWork';
import { ManifestoBreak } from '../components/home/ManifestoBreak';
import { ProcessSection } from '../components/home/ProcessSection';
import { ServicesAccordion } from '../components/home/ServicesAccordion';
import { BeyondSoftware } from '../components/home/BeyondSoftware';
import { TeamSection } from '../components/home/TeamSection';
import { MetricsStrip } from '../components/home/MetricsStrip';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { CtaBanner } from '../components/home/CtaBanner';

export const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main>
      <HeroSection />
      <PhilosophyBanner />
      <SelectedWork />
      <ManifestoBreak />
      <ProcessSection />
      <ServicesAccordion />
      <BeyondSoftware />
      <TeamSection />
      <MetricsStrip />
      <TestimonialsSection />
      <CtaBanner />
    </main>
  );
};

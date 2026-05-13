'use client';

import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { navItems } from './data/portfolio';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  useEffect(() => {
    const updateActiveSection = () => {
      const current = navItems.reduce((active, item) => {
        const section = document.querySelector(item.href);
        if (!section) return active;

        const top = section.getBoundingClientRect().top;
        if (top <= 130) {
          return item.label;
        }

        return active;
      }, 'Home');

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, label: string, href: string) => {
    event.preventDefault();
    setActiveSection(label);
    setIsMenuOpen(false);

    const section = document.querySelector(href);
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0c1010] text-[#e7e7e1]">
      <Navbar
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen((value) => !value)}
        onNavClick={handleNavClick}
      />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

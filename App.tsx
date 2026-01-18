import React, { useState, useEffect } from 'react';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Simple scroll spy to update active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'education', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-gray-100 overflow-hidden">
      <Background />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar activeSection={activeSection} />
        
        <main className="flex-grow container mx-auto px-4 py-8 space-y-24 md:space-y-32">
          <section id="home" className="min-h-screen flex items-center pt-16">
            <Hero />
          </section>

          <section id="education" className="pt-20">
            <Education />
          </section>

          <section id="skills" className="pt-20">
            <Skills />
          </section>

          <section id="projects" className="pt-20">
            <Projects />
          </section>

          <section id="contact" className="pt-20 pb-20">
            <Contact />
          </section>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default App;
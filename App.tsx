import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects, ProjectData } from './components/Projects';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { GridBackground } from './components/GridBackground';
import { Testimonials } from './components/Testimonials';
import { BookConsultation } from './components/BookConsultation';
import { Contact } from './components/Contact';
import { AboutPage } from './components/AboutPage';
import { ProjectDetail } from './components/ProjectDetail';
import { Newsletter } from './components/Newsletter';
import { FreeConsultationSection } from './components/FreeConsultationSection';

type Page = 'home' | 'projects' | 'consultation' | 'contact' | 'about' | 'project-detail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleProjectSelect = (project: ProjectData) => {
    setSelectedProject(project);
    navigate('project-detail');
  };

  return (
    <div className="relative min-h-screen bg-brand-black text-white selection:bg-brand-yellow selection:text-brand-black font-sans">
      <GridBackground />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar 
          isScrolled={isScrolled} 
          currentPage={currentPage} 
          onNavigate={navigate} 
        />
        
        <main className="flex-grow">
          {currentPage === 'home' && (
            <>
              <Hero onNavigate={navigate} />
              <About onNavigate={navigate} />
              <Services />
              <FreeConsultationSection onNavigate={navigate} />
              <Testimonials />
              <WhyChooseUs />
              <Newsletter />
              <CTA onNavigate={navigate} />
            </>
          )}

          {currentPage === 'about' && <AboutPage />}

          {currentPage === 'projects' && (
            <Projects onProjectSelect={handleProjectSelect} />
          )}

          {currentPage === 'project-detail' && selectedProject && (
            <ProjectDetail 
              project={selectedProject} 
              onBack={() => navigate('projects')} 
            />
          )}
          
          {currentPage === 'consultation' && <BookConsultation />}
          
          {currentPage === 'contact' && <Contact />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
};

export default App;
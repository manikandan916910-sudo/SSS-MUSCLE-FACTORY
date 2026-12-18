/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { EnrollmentModal, ProgramModal } from './components/InteractiveModals';
import { LoginPage } from './components/LoginPage';
import { MembershipSection } from './components/MembershipSection';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { TrainersSection } from './components/TrainersSection';
import { MembershipPlan, TrainerProfile, TrainingProgram } from './data/gymData';

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'login'>('home');
  const [activeProgram, setActiveProgram] = useState<TrainingProgram | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  const handleNavigateSection = (sectionId: string) => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenLogin = () => {
    setActiveView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080809] text-neutral-100 flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigateSection={handleNavigateSection}
        onOpenLogin={handleOpenLogin}
      />

      {activeView === 'login' ? (
        <LoginPage onBackToHome={() => handleNavigateSection('home')} />
      ) : (
        <main className="flex-1">
          <HeroSection
            onJoinClick={() => handleNavigateSection('membership')}
            onExplorePrograms={() => handleNavigateSection('programs')}
          />
          <AboutSection />
          <MembershipSection onSelectPlan={(plan) => setSelectedPlan(plan)} />
          <ProgramsSection onExploreProgram={(program) => setActiveProgram(program)} />
          <TrainersSection onBookTrainer={(trainer) => setSelectedTrainer(trainer)} />
          <GallerySection />
          <ContactSection />
        </main>
      )}

      <Footer onNavigateSection={handleNavigateSection} onOpenLogin={handleOpenLogin} />

      <ProgramModal
        program={activeProgram}
        onClose={() => setActiveProgram(null)}
        onJoinMembership={() => handleNavigateSection('membership')}
      />

      <EnrollmentModal
        selectedPlan={selectedPlan}
        selectedTrainer={selectedTrainer}
        onClose={() => {
          setSelectedPlan(null);
          setSelectedTrainer(null);
        }}
      />
    </div>
  );
}

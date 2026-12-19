import { useState, useCallback } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import StudioSection from './components/StudioSection';
import PricingSection from './components/PricingSection';
import BriefSection from './components/BriefSection';
import SiteFooter from './components/SiteFooter';
import ProjectDetail from './pages/ProjectDetail';
import './App.css';

function HomePage() {
  const [briefSelection, setBriefSelection] = useState({
    type: '',
    budget: '',
    planName: '',
  });

  const handleSelectPlan = useCallback((preset) => {
    setBriefSelection({
      type: preset.type || '',
      budget: preset.budget || '',
      planName: preset.planName || '',
    });
    const target = document.getElementById('brief');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectPlan={handleSelectPlan} />
        <ProcessSection />
        <StudioSection />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <BriefSection
          selection={briefSelection}
          onSelectionChange={setBriefSelection}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </MotionConfig>
  );
}

export default App;

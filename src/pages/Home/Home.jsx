import React from 'react';
import Header from '../../components/Header';
import HeroLeft from './components/HeroLeft';
import HeroRight from './components/HeroRight';
import Ticker from './components/Ticker';
import MissionSection from './components/MissionSection';
import ChallengeSection from './components/ChallengeSection';
import FortKnoxSection from './components/FortKnoxSection';
import ResearchPillars from './components/ResearchPillars';
import EcosystemSection from './components/EcosystemSection';
import CTASection from './components/CTASection';
import Footer from '../../components/Footer';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <div className="hero-section" style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 83px)' }}>
        <div className="home-content">
          <HeroLeft />
          <HeroRight />
        </div>
        <Ticker />
      </div>
      <MissionSection />
      <ChallengeSection />
      <FortKnoxSection />
      <ResearchPillars />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import CarePathwaySection from './components/CarePathwaySection';
import IndicationSection from './components/IndicationSection';
import FiguresSection from './components/FiguresSection';
import BenefitsSection from './components/BenefitsSection';
import AboutSection from './components/AboutSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen bg-[#FAF8FC] text-[#2F2244] flex flex-col">
          <Header />
          <main className="flex-1">
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <CarePathwaySection />
            <IndicationSection />
            <FiguresSection />
            <BenefitsSection />
            <AboutSection />
            <TeamSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

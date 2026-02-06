import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import DisciplineSection from './sections/DisciplineSection';
import StrengthSection from './sections/StrengthSection';
import ProgramsSection from './sections/ProgramsSection';
import FacilitiesSection from './sections/FacilitiesSection';
import TrainersSection from './sections/TrainersSection';
import MembershipSection from './sections/MembershipSection';
import WhyTrainSection from './sections/WhyTrainSection';
import ClassDetailsSection from './sections/ClassDetailsSection';
import GallerySection from './sections/GallerySection';
import FAQSection from './sections/FAQSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Global snap configuration for pinned sections
    const setupGlobalSnap = () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (reduceMotion || !isDesktop) return;

      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? value
            );
            return target;
          },
          duration: { min: 0.2, max: 0.4 },
          delay: 0.05,
          ease: 'power2.out',
        },
      });
    };

    // Delay snap setup to ensure all ScrollTriggers are created
    const timer = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-background text-foreground">
      {/* Background Atmosphere */}
      <div className="bg-atmosphere" aria-hidden="true" />

      {/* Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* WhatsApp CTA */}
      <a
        href="https://wa.me/916394175639"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <span className="whatsapp-fab__label">WhatsApp</span>
        <span className="whatsapp-fab__number">+91 6394175639</span>
      </a>
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero - pin: true */}
        <div className="relative z-10">
          <HeroSection />
        </div>
        
        {/* Section 2: Discipline - pin: true */}
        <div className="relative z-20">
          <DisciplineSection />
        </div>
        
        {/* Section 3: Strength - pin: true */}
        <div className="relative z-30">
          <StrengthSection />
        </div>
        
        {/* Section 4: Programs - pin: true */}
        <div className="relative z-40">
          <ProgramsSection />
        </div>
        
        {/* Section 5: Facilities - pin: true */}
        <div className="relative z-50">
          <FacilitiesSection />
        </div>
        
        {/* Section 6: Trainers - pin: true */}
        <div className="relative z-[60]">
          <TrainersSection />
        </div>
        
        {/* Section 7: Membership - pin: true */}
        <div className="relative z-[70]">
          <MembershipSection />
        </div>
        
        {/* Flowing Sections */}
        <div className="relative z-[80]">
          <WhyTrainSection />
        </div>
        
        <div className="relative z-[90]">
          <ClassDetailsSection />
        </div>
        
        <div className="relative z-[100]">
          <GallerySection />
        </div>
        
        <div className="relative z-[110]">
          <FAQSection />
        </div>
        
        <div className="relative z-[120]">
          <ContactSection />
        </div>
        
        <div className="relative z-[130]">
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;

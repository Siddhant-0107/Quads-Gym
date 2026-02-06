import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TrainersSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  const shouldAnimate = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    return !reduceMotion && isDesktop;
  };

  const trainers = [
    { name: 'Coach Raj', specialty: 'Strength & Powerlifting' },
    { name: 'Coach Priya', specialty: 'HIIT & Conditioning' },
    { name: 'Coach Arjun', specialty: 'Mobility & Recovery' },
  ];

  useLayoutEffect(() => {
    if (!shouldAnimate()) return;
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        rightPanelRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-60vw' },
        { x: 0, ease: 'none' },
        0
      );

      // Red line draw-on
      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, {
          strokeDasharray: lineLength,
          strokeDashoffset: lineLength,
        });
        scrollTl.to(
          lineRef.current,
          { strokeDashoffset: 0, ease: 'none' },
          0.1
        );
      }

      // Trainer list items
      const trainerItems = leftPanelRef.current?.querySelectorAll('.trainer-item');
      if (trainerItems) {
        scrollTl.fromTo(
          trainerItems,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.1, ease: 'none' },
          0.15
        );
      }

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        rightPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        leftPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        scrollTl.to(
          lineRef.current,
          { strokeDashoffset: lineLength, ease: 'power2.in' },
          0.7
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="trainers"
      className="section-pinned bg-background flex overflow-hidden"
    >
      {/* Left Content Panel (45%) */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[45%] h-full panel-surface flex items-center will-change-transform"
      >
        {/* Red Line SVG */}
        <svg
          className="absolute bottom-[25%] left-0 w-full h-24 pointer-events-none"
          viewBox="0 0 800 96"
          preserveAspectRatio="none"
        >
          <path
            ref={lineRef}
            d="M 850 70 Q 600 70 400 60 T -50 50"
            className="red-line"
          />
        </svg>

        <div className="px-8 lg:px-16 py-20">
          <span className="trainer-item eyebrow block mb-4">COACHES</span>

          <h2 className="hero-headline text-white text-[clamp(26px,4.2vw,60px)] mb-6">
            TRAINERS WHO
            <br />
            <span className="text-accent-red">PAY ATTENTION.</span>
          </h2>

          <p className="trainer-item text-[#A6A6AA] text-base lg:text-lg leading-relaxed max-w-md mb-10">
            Form checks, progress tracking, and real feedback—every session.
            Our coaches are invested in your success.
          </p>

          {/* Trainer List */}
          <div className="space-y-4 mb-10">
            {trainers.map((trainer) => (
              <div
                key={trainer.name}
                className="trainer-item flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 bg-accent-red/20 rounded-full flex items-center justify-center">
                  <Award size={18} className="text-accent-red" />
                </div>
                <div>
                  <p className="text-white font-semibold">{trainer.name}</p>
                  <p className="text-[#A6A6AA] text-sm">{trainer.specialty}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollToSection('#contact')}
            className="trainer-item btn-primary flex items-center gap-2"
          >
            Meet the Team
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Right Media Panel (55%) */}
      <div
        ref={rightPanelRef}
        className="absolute right-0 top-0 w-[55%] h-full will-change-transform opacity-100 lg:opacity-0"
      >
        <img
          src="/trainer_coaching.jpg"
          alt="Trainer Coaching"
          className="w-full h-full object-cover media-image"
        />
        <div className="absolute inset-0 media-overlay-left" />
      </div>
    </section>
  );
};

export default TrainersSection;

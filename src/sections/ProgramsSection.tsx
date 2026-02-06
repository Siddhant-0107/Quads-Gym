import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Dumbbell, Flame, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ProgramsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  const shouldAnimate = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    return !reduceMotion && isDesktop;
  };

  const programs = [
    {
      title: 'STRENGTH',
      description: 'Heavy lifting. Form first.',
      image: '/program_strength.jpg',
      icon: Dumbbell,
    },
    {
      title: 'HIIT',
      description: 'Short bursts. Maximum burn.',
      image: '/program_hiit.jpg',
      icon: Flame,
    },
    {
      title: 'PERSONAL TRAINING',
      description: 'Built for your body.',
      image: '/program_pt.jpg',
      icon: User,
    },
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
      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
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

      // Cards stagger from bottom
      const cards = cardsRef.current?.querySelectorAll('.program-card');
      if (cards) {
        scrollTl.fromTo(
          cards,
          { y: '50vh', opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.08, ease: 'none' },
          0.08
        );
      }

      // Card badges
      const badges = cardsRef.current?.querySelectorAll('.card-badge');
      if (badges) {
        scrollTl.fromTo(
          badges,
          { scale: 0, rotate: -12 },
          { scale: 1, rotate: 0, stagger: 0.08, ease: 'back.out(1.7)' },
          0.18
        );
      }

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: -20, opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      if (cards) {
        scrollTl.fromTo(
          cards,
          { y: 0, opacity: 1 },
          { y: '-25vh', opacity: 0.25, stagger: 0.05, ease: 'power2.in' },
          0.7
        );
      }

      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        scrollTl.to(
          lineRef.current,
          { strokeDashoffset: -lineLength, ease: 'power2.in' },
          0.7
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="section-pinned bg-background flex flex-col justify-center overflow-hidden"
    >
      {/* Red Line SVG */}
      <svg
        className="absolute top-[35%] left-0 w-full h-24 pointer-events-none z-10"
        viewBox="0 0 1920 96"
        preserveAspectRatio="none"
      >
        <path
          ref={lineRef}
          d="M -100 50 Q 400 50 960 40 T 2020 30"
          className="red-line"
        />
      </svg>

      {/* Headline */}
      <div ref={headlineRef} className="px-6 lg:px-[7vw] mb-8">
        <span className="eyebrow block mb-4">PROGRAMS</span>
        <h2 className="hero-headline text-white text-[clamp(28px,4.6vw,64px)]">
          TRAIN WITH A <span className="text-accent-red">SYSTEM.</span>
        </h2>
        <p className="text-[#A6A6AA] text-base lg:text-lg mt-4 max-w-xl">
          Progressive plans, clear goals, and coaches who hold you accountable.
        </p>
      </div>

      {/* Program Cards */}
      <div
        ref={cardsRef}
        className="px-6 lg:px-[7vw] grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {programs.map((program, index) => (
          <div
            key={program.title}
            className="program-card relative h-[50vh] rounded-xl overflow-hidden group cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Background Image */}
            <img
              src={program.image}
              alt={program.title}
              className="absolute inset-0 w-full h-full object-cover media-image transition-transform duration-700 group-hover:scale-110"
            />

            {/* Card Badge Icon */}
            <div className="card-badge absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center z-20">
              <program.icon size={22} className="text-[#0B0B0C]" />
            </div>

            {/* Card Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-2">
                {program.title}
              </h3>
              <div className="w-12 h-0.5 bg-accent-red mb-3" />
              <p className="text-[#A6A6AA] text-sm">{program.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProgramsSection;

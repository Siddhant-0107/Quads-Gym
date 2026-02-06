import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  const shouldAnimate = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    return !reduceMotion && isDesktop;
  };

  // Auto-play entrance animation on load
  useEffect(() => {
    if (!shouldAnimate()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background animation
      tl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 },
        0
      );

      // Headline lines staggered rise
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        tl.fromTo(
          headlineLines,
          { y: 60, opacity: 0, rotateX: 25 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.15 },
          0.3
        );
      }

      // Red line draw
      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, {
          strokeDasharray: lineLength,
          strokeDashoffset: lineLength,
        });
        tl.to(
          lineRef.current,
          { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' },
          0.5
        );
      }

      // Stats and CTA
      tl.fromTo(
        statsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.8
      );

      tl.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.9
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(headlineRef.current, { x: 0, opacity: 1 });
            gsap.set(bgRef.current, { scale: 1, x: 0 });
            if (lineRef.current) {
              gsap.set(lineRef.current, { strokeDashoffset: 0 });
            }
            gsap.set(statsRef.current, { x: 0, opacity: 1 });
            gsap.set(ctaRef.current, { x: 0, opacity: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold position (already animated on load)
      // SETTLE (30-70%): Hold
      // EXIT (70-100%): Elements exit

      // Headline exit
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Background exit
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, x: 0 },
        { scale: 1.06, x: '6vw', ease: 'power2.in' },
        0.7
      );

      // Stats exit
      scrollTl.fromTo(
        statsRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // CTA exit
      scrollTl.fromTo(
        ctaRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Line exit
      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        scrollTl.fromTo(
          lineRef.current,
          { strokeDashoffset: 0 },
          { strokeDashoffset: -lineLength, ease: 'power2.in' },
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
      className="section-pinned bg-background flex items-center justify-center pt-24 lg:pt-0"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform opacity-100 lg:opacity-0"
      >
        <img
          src="/hero_gym_floor.jpg"
          alt="QUADS GYM"
          className="w-full h-full object-cover media-image"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 media-overlay-right" />
      </div>

      {/* Red Traveling Line SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        <path
          ref={lineRef}
          d="M -100 850 Q 400 850 600 800 T 1100 750 T 1600 700 T 2000 650"
          className="red-line"
        />
      </svg>

      {/* Content */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center px-6 lg:px-[7vw] py-10 lg:py-0">
        {/* Headline */}
        <div ref={headlineRef} className="mb-10">
          <h1 className="hero-headline text-white">
            <span className="headline-line block text-[clamp(34px,12vw,120px)]">
              BUILD
            </span>
            <span className="headline-line block text-[clamp(34px,12vw,120px)] text-accent-red">
              POWER.
            </span>
            <span className="headline-line block text-[clamp(26px,8vw,88px)]">
              BUILD DISCIPLINE.
            </span>
          </h1>
          <p className="headline-line mt-6 text-base lg:text-lg text-[#A6A6AA] max-w-xl">
            A gym for people who train with intent.
          </p>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 lg:mt-0 lg:absolute lg:bottom-[10vh] left-0 right-0 px-0 lg:px-[7vw]">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-6 lg:gap-10">
              <div>
                <p className="eyebrow mb-1">Hours</p>
                <p className="text-white font-semibold">5:00 AM – 10:00 PM</p>
              </div>
              <div>
                <p className="eyebrow mb-1">Focus</p>
                <p className="text-white font-semibold">Strength + Conditioning</p>
              </div>
              <div>
                <p className="eyebrow mb-1">Training</p>
                <p className="text-white font-semibold">Personal Training</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('#membership')}
                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Join Now
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection('#facilities')}
                className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Calendar size={18} />
                View Class Schedule
              </button>
            </div>
          </div>

          {/* Micro Note */}
          <p className="mt-4 text-sm text-[#A6A6AA]">
            No commitment. Start today.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

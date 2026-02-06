import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DisciplineSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  const shouldAnimate = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    return !reduceMotion && isDesktop;
  };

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
      // Left media panel enters from left
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Right panel enters from right
      scrollTl.fromTo(
        rightPanelRef.current,
        { x: '60vw' },
        { x: 0, ease: 'none' },
        0
      );

      // Headline words reveal
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words) {
        scrollTl.fromTo(
          words,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.05
        );
      }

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

      // Content elements
      const contentElements = rightPanelRef.current?.querySelectorAll('.content-item');
      if (contentElements) {
        scrollTl.fromTo(
          contentElements,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'none' },
          0.1
        );
      }

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="discipline"
      className="section-pinned bg-background flex overflow-hidden"
    >
      {/* Left Media Panel (55%) */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[55%] h-full will-change-transform opacity-100 lg:opacity-0"
      >
        <img
          src="/discipline_lifter.jpg"
          alt="Discipline"
          className="w-full h-full object-cover media-image"
        />
        <div className="absolute inset-0 media-overlay-right" />
      </div>

      {/* Right Content Panel (45%) */}
      <div
        ref={rightPanelRef}
        className="absolute right-0 top-0 w-[45%] h-full panel-surface flex items-center will-change-transform"
      >
        {/* Red Line SVG */}
        <svg
          className="absolute bottom-[20%] left-0 w-full h-32 pointer-events-none"
          viewBox="0 0 800 128"
          preserveAspectRatio="none"
        >
          <path
            ref={lineRef}
            d="M -50 100 Q 200 100 400 80 T 850 60"
            className="red-line"
          />
        </svg>

        <div className="px-8 lg:px-16 py-20">
          <span className="content-item eyebrow block mb-4">
            TRAINING PHILOSOPHY
          </span>

          <h2
            ref={headlineRef}
            className="hero-headline text-white text-[clamp(28px,4.6vw,64px)] mb-6"
          >
            <span className="word inline-block">DISCIPLINE</span>{' '}
            <span className="word inline-block">IS</span>{' '}
            <span className="word inline-block">A</span>{' '}
            <span className="word inline-block text-accent-red">MUSCLE.</span>
          </h2>

          <p className="content-item text-[#A6A6AA] text-base lg:text-lg leading-relaxed max-w-md mb-10">
            Show up. Do the work. Repeat. Our program is built on progressive
            overload—for your body and your habits. Every session is a step
            toward becoming unstoppable.
          </p>

          <div className="content-item flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('#programs')}
              className="btn-primary flex items-center gap-2"
            >
              Explore Programs
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('#trainers')}
              className="btn-secondary flex items-center gap-2"
            >
              <Users size={18} />
              Meet the Coaches
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DisciplineSection;

import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FacilitiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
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
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightPanelRef.current,
        { x: '60vw' },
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

      // Info columns
      const infoItems = rightPanelRef.current?.querySelectorAll('.info-item');
      if (infoItems) {
        scrollTl.fromTo(
          infoItems,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: 'none' },
          0.12
        );
      }

      // SETTLE (30-70%): Hold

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
      id="facilities"
      className="section-pinned bg-background flex overflow-hidden"
    >
      {/* Left Media Panel (55%) */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[55%] h-full will-change-transform opacity-100 lg:opacity-0"
      >
        <img
          src="/facilities_interior.jpg"
          alt="Facilities"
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
          className="absolute top-[30%] left-0 w-full h-24 pointer-events-none"
          viewBox="0 0 800 96"
          preserveAspectRatio="none"
        >
          <path
            ref={lineRef}
            d="M -50 70 Q 200 70 400 60 T 850 50"
            className="red-line"
          />
        </svg>

        <div className="px-8 lg:px-16 py-20">
          <span className="info-item eyebrow block mb-4">
            FACILITIES & SCHEDULE
          </span>

          <h2 className="hero-headline text-white text-[clamp(28px,4.6vw,64px)] mb-8">
            OPEN EARLY.
            <br />
            <span className="text-accent-red">OPEN LATE.</span>
          </h2>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
            {/* Hours */}
            <div className="info-item">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={18} className="text-accent-red" />
                <span className="eyebrow">HOURS</span>
              </div>
              <p className="text-white font-medium">Mon–Fri: 5:00 AM – 10:00 PM</p>
              <p className="text-white font-medium">Sat–Sun: 6:00 AM – 9:00 PM</p>
            </div>

            {/* Equipment */}
            <div className="info-item">
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={18} className="text-accent-red" />
                <span className="eyebrow">EQUIPMENT</span>
              </div>
              <p className="text-white font-medium">Racks • Barbells • Dumbbells</p>
              <p className="text-white font-medium">Cables • Cardio • Recovery</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="info-item flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('#membership')}
              className="btn-primary flex items-center gap-2"
            >
              Book a Free Class
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('#class-details')}
              className="btn-secondary"
            >
              View Full Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;

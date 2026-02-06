import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MembershipSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);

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

      // Price reveal
      scrollTl.fromTo(
        priceRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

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
      id="membership"
      className="section-pinned bg-background flex overflow-hidden"
    >
      {/* Left Media Panel (55%) */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[55%] h-full will-change-transform opacity-100 lg:opacity-0"
      >
        <img
          src="/membership_athlete.jpg"
          alt="Membership"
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
          <span className="eyebrow block mb-4">MEMBERSHIP</span>

          <h2 className="hero-headline text-white text-[clamp(26px,4.2vw,60px)] mb-6">
            START TODAY.
            <br />
            <span className="text-accent-red">NOT MONDAY.</span>
          </h2>

          <p className="text-[#A6A6AA] text-base lg:text-lg leading-relaxed max-w-md mb-8">
            Choose a plan that fits your schedule. Cancel or pause anytime.
            Your fitness journey starts now.
          </p>

          {/* Price */}
          <div ref={priceRef} className="mb-8">
            <p className="text-[#A6A6AA] text-sm mb-2">Starting from</p>
            <p className="font-display text-5xl lg:text-6xl font-bold text-white">
              <span className="text-accent-red">₹2,999</span>
              <span className="text-2xl text-[#A6A6AA]">/month</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
              onClick={() => scrollToSection('#contact')}
              className="btn-primary flex items-center gap-2"
            >
              Join Now
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('#why-train')}
              className="btn-secondary flex items-center gap-2"
            >
              <Check size={18} />
              Compare Plans
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[#A6A6AA] text-sm">
              <Shield size={16} className="text-accent-red" />
              <span>Free trial class</span>
            </div>
            <div className="flex items-center gap-2 text-[#A6A6AA] text-sm">
              <Check size={16} className="text-accent-red" />
              <span>No hidden fees</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;

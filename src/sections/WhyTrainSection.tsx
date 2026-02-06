import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WhyTrainSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  const stats = [
    { value: '92%', label: 'Members hit their 90-day goal' },
    { value: '4.9', label: 'Average session rating' },
    { value: '6+', label: 'Classes per day' },
  ];

  const testimonials = [
    {
      quote: 'The coaches actually correct your form. That\'s rare.',
      author: 'Rahul M.',
      role: 'Member since 2023',
    },
    {
      quote: 'I\'ve stayed consistent for 8 months. Never happened before.',
      author: 'Priya S.',
      role: 'Member since 2024',
    },
    {
      quote: 'Best gym in Chennai. The equipment and atmosphere are unmatched.',
      author: 'Arjun K.',
      role: 'Member since 2022',
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(
        headlineRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats reveal
      const statCards = statsRef.current?.querySelectorAll('.stat-card');
      if (statCards) {
        gsap.fromTo(
          statCards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Testimonials reveal
      const testimonialCards = testimonialsRef.current?.querySelectorAll('.testimonial-card');
      if (testimonialCards) {
        gsap.fromTo(
          testimonialCards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-train"
      className="bg-background py-24 lg:py-36"
    >
      <div className="px-6 lg:px-[7vw] max-w-6xl mx-auto">
        {/* Headline */}
        <div ref={headlineRef} className="section-header">
          <p className="eyebrow section-eyebrow">PROOF</p>
          <h2 className="section-title">
            WHY TRAIN <span className="text-accent-red">HERE</span>
          </h2>
          <p className="section-subtitle">
            Progress that is measured, coached, and repeated. Members stay because the
            system works.
          </p>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card panel-surface panel-hover rounded-xl p-8 text-center"
            >
              <p className="stat-number mb-4">{stat.value}</p>
              <p className="text-[#A6A6AA] text-sm lg:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div ref={testimonialsRef}>
          <div className="flex items-center justify-center gap-2 mb-10">
            <Star size={20} className="text-accent-red fill-accent-red" />
            <span className="eyebrow">MEMBER STORIES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="testimonial-card panel-surface panel-hover rounded-xl p-8 relative"
              >
                <Quote
                  size={32}
                  className="text-accent-red/30 absolute top-6 right-6"
                />
                <p className="text-white text-base lg:text-lg mb-6 relative z-10">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-[#A6A6AA] text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTrainSection;

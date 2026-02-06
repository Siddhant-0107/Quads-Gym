import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, HelpCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FAQSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Do you offer beginner classes?',
      answer: 'Absolutely! We have dedicated beginner programs that focus on building proper form and foundational strength. Our coaches work closely with newcomers to ensure they feel comfortable and confident.',
    },
    {
      question: 'What should I bring to my first session?',
      answer: 'Just bring comfortable workout clothes, a water bottle, and a towel. We provide all the equipment you\'ll need. If you have specific training shoes, those are recommended but not required.',
    },
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year. Just give us 7 days notice and we\'ll pause your billing until you\'re ready to return.',
    },
    {
      question: 'Is there parking available?',
      answer: 'Yes, we have dedicated parking for gym members. There\'s also street parking available nearby during peak hours.',
    },
    {
      question: 'What are your COVID-19 safety measures?',
      answer: 'We maintain rigorous cleaning protocols, provide sanitization stations throughout the facility, and ensure proper ventilation. Equipment is sanitized after each use.',
    },
    {
      question: 'Do you offer nutrition guidance?',
      answer: 'Yes, our premium and elite memberships include nutrition consultations. We also offer standalone nutrition coaching packages tailored to your goals.',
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

      // Accordion items reveal
      const items = accordionRef.current?.querySelectorAll('.accordion-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            scrollTrigger: {
              trigger: accordionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="bg-background py-24 lg:py-36"
    >
      <div className="px-6 lg:px-[7vw]">
        <div className="max-w-4xl mx-auto">
          {/* Headline */}
          <div ref={headlineRef} className="section-header">
            <p className="eyebrow section-eyebrow">NEED CLARITY</p>
            <div className="flex items-center justify-center gap-3">
              <HelpCircle size={28} className="text-accent-red" />
              <h2 className="section-title">QUESTIONS?</h2>
            </div>
            <p className="section-subtitle">
              Everything you need before you walk in for your first session.
            </p>
          </div>

          {/* Accordion */}
          <div ref={accordionRef} className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="accordion-item panel-surface panel-hover rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="text-white font-semibold text-base lg:text-lg pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-accent-red flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-64' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-[#A6A6AA] text-sm lg:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

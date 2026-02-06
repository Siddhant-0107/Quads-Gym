import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Dumbbell, Flame, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ClassDetailsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  const classBlocks = [
    {
      title: 'WARMUP',
      description: 'Movement prep, activation, and mobility. Get your body ready to perform at its peak.',
      icon: Activity,
    },
    {
      title: 'MAIN LIFT',
      description: 'Compound work with progressive loading. Build strength through structured programming.',
      icon: Dumbbell,
    },
    {
      title: 'ACCESSORY & CONDITIONING',
      description: 'Volume, core, and engine work. Develop muscular endurance and functional fitness.',
      icon: Flame,
    },
    {
      title: 'COOLDOWN',
      description: 'Stretching + recovery guidance. Optimize recovery and prevent injury.',
      icon: Heart,
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Image scale animation
      const imgElement = imageRef.current?.querySelector('img');
      if (imgElement) {
        gsap.fromTo(
          imgElement,
          { scale: 1.05 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      // Blocks reveal
      const blocks = blocksRef.current?.querySelectorAll('.class-block');
      if (blocks) {
        gsap.fromTo(
          blocks,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: {
              trigger: blocksRef.current,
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
      id="class-details"
      className="bg-background py-24 lg:py-32"
    >
      <div className="px-6 lg:px-[7vw]">
        {/* Headline */}
        <div className="section-header text-left mx-0 max-w-3xl">
          <p className="eyebrow section-eyebrow">CLASS FLOW</p>
          <h2 className="section-title text-left">
            WHAT TO EXPECT <span className="text-accent-red">IN CLASS</span>
          </h2>
          <p className="section-subtitle text-left">
            A clear structure so you know exactly how every session progresses.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Sticky Image */}
          <div
            ref={imageRef}
            className="relative h-[500px] lg:h-[700px] rounded-xl overflow-hidden lg:sticky lg:top-24"
          >
            <img
              src="/class_scene.jpg"
              alt="Class in action"
              className="w-full h-full object-cover media-image"
            />
            <div className="absolute inset-0 media-overlay-bottom" />
          </div>

          {/* Class Blocks */}
          <div ref={blocksRef} className="space-y-6">
            {classBlocks.map((block, index) => (
              <div
                key={block.title}
                className="class-block panel-surface panel-hover rounded-xl p-6 lg:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent-red/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <block.icon size={22} className="text-accent-red" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-accent-red font-mono text-sm">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-xl lg:text-2xl font-bold text-white">
                        {block.title}
                      </h3>
                    </div>
                    <div className="w-12 h-0.5 bg-accent-red mb-4" />
                    <p className="text-[#A6A6AA] leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClassDetailsSection;

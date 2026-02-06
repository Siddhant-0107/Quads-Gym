import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const galleryImages = [
    '/gallery_1.jpg',
    '/gallery_2.jpg',
    '/gallery_3.jpg',
    '/gallery_4.jpg',
    '/gallery_5.jpg',
    '/gallery_6.jpg',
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

      // Grid images stagger reveal
      const images = gridRef.current?.querySelectorAll('.gallery-item');
      if (images) {
        gsap.fromTo(
          images,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="gallery"
      className="bg-background py-24 lg:py-32"
    >
      <div className="px-6 lg:px-[7vw]">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="eyebrow section-eyebrow">INSIDE QUADS</p>
            <h2 className="section-title text-left">
              THE <span className="text-accent-red">GRIND</span>
            </h2>
            <p className="section-subtitle text-left">
              Real sessions, real energy, real results. Take a look inside.
            </p>
          </div>
          <a
            href="https://instagram.com/quads__gym"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <Instagram size={18} />
            Follow @quads__gym
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Gallery Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-1"
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-item relative aspect-square overflow-hidden group cursor-pointer"
            >
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover media-image transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 media-overlay-bottom opacity-40" />
              <div className="absolute inset-0 bg-accent-red/0 group-hover:bg-accent-red/20 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram size={32} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

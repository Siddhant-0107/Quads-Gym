import { Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    programs: [
      { label: 'Strength Training', href: '#programs' },
      { label: 'HIIT', href: '#programs' },
      { label: 'Personal Training', href: '#programs' },
      { label: 'Group Classes', href: '#class-details' },
    ],
    company: [
      { label: 'About Us', href: '#discipline' },
      { label: 'Our Trainers', href: '#trainers' },
      { label: 'Facilities', href: '#facilities' },
      { label: 'Gallery', href: '#gallery' },
    ],
    support: [
      { label: 'Contact', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Membership', href: '#membership' },
      { label: 'Privacy Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/quads__gym', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background border-t border-white/10">
      <div className="px-6 lg:px-[7vw] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-3xl lg:text-4xl font-bold text-white tracking-tight inline-block mb-6"
            >
              QUADS<span className="text-accent-red">.</span>GYM
            </a>
            <p className="text-[#A6A6AA] text-sm lg:text-base max-w-sm mb-6">
              A gym for people who train with intent. Build power. Build discipline.
              Join the movement.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent-red/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="eyebrow mb-6">PROGRAMS</h4>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#A6A6AA] text-sm lg:text-base hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="eyebrow mb-6">COMPANY</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#A6A6AA] text-sm lg:text-base hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="eyebrow mb-6">SUPPORT</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#A6A6AA] text-sm lg:text-base hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 px-6 lg:px-[7vw] py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A6A6AA] text-sm">
            {currentYear} QUADS GYM. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#A6A6AA] text-sm hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-[#A6A6AA] text-sm hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

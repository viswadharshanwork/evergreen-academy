import { useState, useEffect } from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useInView } from '@/hooks/useInView';

export function Footer() {
  const [footerRef, isFooterInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Facebook, label: 'FACEBOOK', color: '#1877F2', href: 'https://facebook.com' },
    { icon: Instagram, label: 'INSTAGRAM', color: '#E4405F', href: 'https://instagram.com' },
    { icon: Twitter, label: 'TWITTER', color: '#1DA1F2', href: 'https://twitter.com' },
    { icon: Linkedin, label: 'LINKEDIN', color: '#0A66C2', href: 'https://linkedin.com' },
    { icon: Youtube, label: 'YOUTUBE', color: '#FF0000', href: 'https://youtube.com' },
  ];

  const quickLinks = [
    { label: 'Admissions', href: '/admissions' },
    { label: 'Academic Calendar', href: '/news' },
    { label: 'Campus Map', href: '/contact' },
    { label: 'Careers', href: '/contact' },
    { label: 'Privacy Policy', href: '/contact' },
  ];

  return (
    <>
      <footer ref={footerRef} className="bg-[#1a2e1a] text-white pt-20 pb-10 relative overflow-hidden">
        {/* Watermark */}
        <div 
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 text-[15vw] font-black pointer-events-none select-none tracking-tighter whitespace-nowrap transition-all duration-[1200ms] ease-out transform ${
            isFooterInView ? 'opacity-[0.15] scale-100' : 'opacity-0 scale-0.8'
          }`}
        >
          EVERGREEN
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
            {/* Column 1: Contact */}
            <div 
              className={`transition-all duration-600 ease-out transform ${
                isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <h4 
                className={`font-bold mb-6 tracking-widest uppercase text-sm transition-all duration-400 transform ${
                  isFooterInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[20px]'
                }`}
                style={{ transitionDelay: '100ms' }}
              >
                Contact
              </h4>
              <div 
                className={`flex flex-col gap-1 transition-all duration-300 transform ${
                  isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                }`}
                style={{ transitionDelay: '180ms' }}
              >
                <p className="text-gray-400 mb-6 font-medium leading-relaxed">
                  Evergreen International Academy,<br />
                  123 Academiz Way,<br />
                  City, State, Zip
                </p>
              </div>
              <div 
                className={`transition-all duration-300 transform ${
                  isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                }`}
                style={{ transitionDelay: '260ms' }}
              >
                <p className="text-gray-400 font-medium hover:text-[#4ade80] hover:underline cursor-pointer transition-colors duration-200">
                  <a href="tel:+15551234567" className="text-inherit hover:text-[#4ade80] no-underline">Phone: (555) 123-4567</a>
                </p>
              </div>
              <div 
                className={`transition-all duration-300 transform ${
                  isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                }`}
                style={{ transitionDelay: '340ms' }}
              >
                <p className="text-gray-400 font-medium hover:text-[#4ade80] hover:underline cursor-pointer transition-colors duration-200">
                  <a href="mailto:info@evergreenacademy.edu" className="text-inherit hover:text-[#4ade80] no-underline">Email: info@evergreenacademy.edu</a>
                </p>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div 
              className={`transition-all duration-600 ease-out transform ${
                isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
              style={{ transitionDelay: '250ms' }}
            >
              <h4 
                className={`font-bold mb-6 tracking-widest uppercase text-sm transition-all duration-400 transform ${
                  isFooterInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[20px]'
                }`}
                style={{ transitionDelay: '250ms' }}
              >
                Quick Links
              </h4>
              <ul className="space-y-4">
                {quickLinks.map((link, idx) => (
                  <li 
                    key={link.label}
                    className={`transition-all duration-300 transform ${
                      isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                    }`}
                    style={{ transitionDelay: `${250 + (idx + 1) * 80}ms` }}
                  >
                    <Link to={link.href} className="text-gray-400 opacity-70 font-medium hover:opacity-100 hover:text-[#4ade80] hover:translate-x-[6px] inline-block transition-all duration-200 no-underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Social Media */}
            <div 
              className={`transition-all duration-600 ease-out transform ${
                isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <h4 
                className={`font-bold mb-6 tracking-widest uppercase text-sm transition-all duration-400 transform ${
                  isFooterInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[20px]'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Social Media
              </h4>
              <div className="flex flex-col gap-4">
                {socialLinks.map((social, idx) => (
                  <div
                    key={social.label}
                    className={`transition-all duration-400 transform ${
                      isFooterInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                    }`}
                    style={{ 
                      transitionDelay: `${400 + (idx + 1) * 80}ms`,
                      animation: isFooterInView ? `bounce 0.5s ease-out forwards ${400 + (idx + 1) * 80}ms` : 'none'
                    }}
                  >
                    <a 
                      href={social.href} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-400 opacity-70 font-medium hover:opacity-100 transition-all duration-200 group no-underline"
                      style={{ '--hover-color': social.color } as any}
                    >
                      <div className="p-2 bg-white/5 rounded group-hover:scale-125 transition-all duration-200">
                        <social.icon size={18} className="group-hover:text-[var(--hover-color)] transition-colors" />
                      </div>
                      <span className="group-hover:text-[var(--hover-color)] transition-colors">{social.label}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 4: Copyright Info */}
            <div 
              className={`flex flex-col justify-between transition-all duration-600 ease-out transform ${
                isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'
              }`}
              style={{ transitionDelay: '550ms' }}
            >
              <div>
                <h4 
                  className={`font-bold mb-6 tracking-widest uppercase text-sm transition-all duration-400 transform ${
                    isFooterInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-[20px]'
                  }`}
                  style={{ transitionDelay: '550ms' }}
                >
                  Evergreen
                </h4>
                <div 
                  className={`transition-all duration-300 transform ${
                    isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                  }`}
                  style={{ transitionDelay: '630ms' }}
                >
                  <p className="text-sm font-medium mb-2 opacity-70">© 2024 EVERGREEN ACADEMY.</p>
                </div>
                <div 
                  className={`transition-all duration-300 transform ${
                    isFooterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
                  }`}
                  style={{ transitionDelay: '710ms' }}
                >
                  <p className="text-sm font-medium text-gray-400 opacity-70 mb-8 uppercase">ALL RIGHTS RESERVED.</p>
                </div>
              </div>
              <p className="text-xs tracking-widest font-bold opacity-30 mt-auto uppercase">DESIGN BY SAHIL DOBARIYA</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-14 h-14 bg-[#1a2e1a] text-white rounded-full flex items-center justify-center shadow-2xl z-[100] transition-all duration-300 transform hover:bg-[#2d5016] hover:scale-110 active:scale-90 ${
          showScrollTop ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-0 translate-y-10'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.3); opacity: 1; }
          85% { transform: scale(0.9); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}} />
    </>
  );
}


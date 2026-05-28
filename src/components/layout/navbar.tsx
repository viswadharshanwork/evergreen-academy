import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'ACADEMICS', href: '/academics' },
    { name: 'ADMISSIONS', href: '/admissions' },
    { name: 'FACULTY', href: '/faculty' },
    { name: 'NEWS & EVENTS', href: '/news' },
    { name: 'GALLERY', href: '/gallery' },
    { name: 'CONTACT', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex flex-col no-underline">
          <span className={`font-bold text-xl leading-none ${isScrolled ? 'text-[#1a2e1a]' : 'text-white'}`}>EVERGREEN</span>
          <span className={`font-medium text-lg leading-none ${isScrolled ? 'text-[#1a2e1a]' : 'text-white'}`}>ACADEMY</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors no-underline relative py-1 ${
                  isScrolled 
                    ? active ? 'text-[#1a2e1a]' : 'text-[#1a2e1a]/70 hover:text-[#1a2e1a]' 
                    : active ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.name}
                {active && (
                  <motion.div 
                    layoutId="navbar-active"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${isScrolled ? 'bg-[#1a2e1a]' : 'bg-white'}`}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/admissions" className="hidden lg:block bg-[#1a2e1a] text-white px-6 py-2 rounded font-bold text-sm tracking-wide border-2 border-transparent hover:bg-transparent hover:text-[#1a2e1a] hover:border-[#1a2e1a] transition-all no-underline">
            ENROLL NOW
          </Link>
          
          <button 
            className="lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Open menu"
          >
            <Menu className={isScrolled ? 'text-[#1a2e1a]' : 'text-white'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="fixed inset-0 z-50 bg-[#1a2e1a] flex flex-col items-center justify-center p-6"
          >
            {/* Close button at top right */}
            <button 
              className="absolute top-6 right-6 text-white hover:text-[#4ade80] transition-colors p-3 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>

            <div className="flex flex-col items-center gap-6 mt-8 w-full max-w-sm">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="w-full text-center"
                >
                  <Link
                    to={link.href}
                    className={`block font-black text-2xl tracking-widest text-center no-underline transition-colors py-3 min-h-[44px] ${
                      isActive(link.href) ? 'text-[#4ade80]' : 'text-white hover:text-[#4ade80]'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="w-full mt-6"
              >
                <Link 
                  to="/admissions" 
                  className="block w-full text-center bg-[#4ade80] text-[#1a2e1a] font-black py-4 rounded-xl tracking-widest uppercase text-sm hover:bg-white transition-colors duration-200 min-h-[44px]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  ENROLL NOW
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

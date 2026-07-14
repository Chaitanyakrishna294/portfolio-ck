import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Technologies', href: '#technologies' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-[24px]' : 'py-[40px]'
        }`}
    >
      <div className="max-w-[1280px] mx-auto px-[32px]">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'glass px-[32px] py-[16px] rounded-[24px]' : 'px-0 py-0 bg-transparent'
          }`}>
          <Link
            to="/"
            className={`text-2xl font-display font-bold tracking-tight z-50 transition-colors duration-300 ${isScrolled ? 'text-text-primary' : 'text-white'
              }`}
          >
            CK<span className={isScrolled ? 'text-primary' : 'text-[#E5F93D]'}>.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-[40px]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[15px] font-medium transition-colors duration-300 ${isScrolled ? 'text-text-secondary hover:text-text-primary' : 'text-white/80 hover:text-white'
                  }`}
              >
                {link.name}
              </a>
            ))}
            <Button href="#contact" variant="primary" className="!h-[48px] !w-auto">
              Let's Talk
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden z-50 p-2 transition-colors duration-300 ${isScrolled ? 'text-text-primary' : 'text-white'
              }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg-primary/98 backdrop-blur-xl flex flex-col items-center justify-center space-y-[40px]"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[32px] font-display font-bold text-text-primary"
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Despre Noi', href: '#about' },
    { name: 'Servicii', href: '#services' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleCall = () => {
    window.location.href = 'tel:+40721930111';
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="LUS Detailing Logo" 
              className="h-8 sm:h-10 lg:h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-text-muted hover:text-primary transition-colors duration-200 font-inter font-medium"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Desktop CTA & Phone */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <button
              onClick={handleCall}
              className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-4 lg:px-6 py-2 lg:py-3 rounded-lg transition-all duration-200 hover:shadow-gold text-sm lg:text-base"
            >
              Rezervă Acum
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-muted hover:text-primary transition-colors duration-200 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-gray-800">
            <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left text-text-muted hover:text-primary transition-colors duration-200 font-inter font-medium py-2"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 sm:pt-4 border-t border-gray-800">
                <a 
                  href="tel:+40721930111" 
                  className="flex items-center text-text-muted hover:text-primary transition-colors duration-200 mb-3 sm:mb-4 py-2"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  0721 930 111
                </a>
                <button
                  onClick={handleCall}
                  className="w-full bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-4 sm:px-6 py-3 rounded-lg transition-all duration-200 text-sm sm:text-base"
                >
                  Rezervă Acum
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const handleBooking = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative bg-background-alt border-t border-primary/20 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-carbon-fiber opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-background-gradient/50 to-background-alt/90" />
      
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-2 mb-6 sm:mb-8 lg:mb-0">
            <img 
              src="/logo.png" 
              alt="LUS Detailing Logo" 
              className="h-12 sm:h-14 lg:h-16 w-auto mb-6 sm:mb-8"
            />
            <p className="font-inter text-text-muted mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
              LUS Detailing - experți în detailing auto premium în Suceava. 
              Aducem înapoi strălucirea showroom-ului cu servicii profesionale 
              și produse de înaltă calitate.
            </p>
            
            <div className="flex space-x-4 mb-6 sm:mb-8">
              <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>

            <button
              onClick={handleBooking}
              className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg transition-all duration-200 text-sm sm:text-base"
            >
              Rezervă Acum
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-semibold text-white text-base sm:text-lg mb-4 sm:mb-6">
              Link-uri Rapide
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { name: 'Servicii', href: '#services' },
                { name: 'Prețuri', href: '#pricing' },
                { name: 'Galerie', href: '#gallery' },
                { name: 'Despre Noi', href: '#about' },
                { name: 'Recenzii', href: '#reviews' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-muted hover:text-primary transition-colors duration-200 font-inter text-sm sm:text-base"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-poppins font-semibold text-white text-base sm:text-lg mb-4 sm:mb-6">
              Contact
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                <span className="font-inter text-text-muted text-sm sm:text-base">
                  Suceava, România
                </span>
              </li>
              <li className="flex items-start">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                <a 
                  href="tel:+40721930111" 
                  className="font-inter text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base"
                >
                  0721 930 111
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:contact@lusdetailing.ro" 
                  className="font-inter text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base"
                >
                  contact@lusdetailing.ro
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                <div className="font-inter text-text-muted text-sm sm:text-base">
                  <div>Luni - Sâmbătă: 8:00 - 18:00</div>
                  <div>Duminică: Închis</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10 py-4 sm:py-6 relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="font-inter text-text-muted text-xs sm:text-sm mb-3 sm:mb-0">
              © 2024 LUS Detailing. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-4 sm:space-x-6">
              <a href="#" className="font-inter text-text-muted hover:text-primary text-xs sm:text-sm transition-colors duration-200">
                Termeni și Condiții
              </a>
              <a href="#" className="font-inter text-text-muted hover:text-primary text-xs sm:text-sm transition-colors duration-200">
                Politica de Confidențialitate
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
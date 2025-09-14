import React from 'react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';

const CTASection = () => {
  const handleGetQuote = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const handleScheduleVisit = () => {
    // Scroll to contact section for scheduling
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-background via-background-gradient to-background-alt overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-primary/25 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-primary/15 rounded-full blur-3xl animate-spotlight"></div>
        <div className="absolute -bottom-16 left-1/3 w-48 h-48 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-10 right-1/4 w-32 h-32 bg-primary/18 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-primary/12 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-36 h-36 bg-primary/22 rounded-full blur-3xl animate-spotlight"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 text-white px-4">
            Gata să Îți Transformi <span className="text-primary">Mașina?</span>
          </h2>
          
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted mb-8 sm:mb-10 max-w-3xl mx-auto mt-4 sm:mt-6 px-4">
            Nu mai aștepta! Contactează-ne astăzi pentru o <span className="text-primary">consultație gratuită</span> și o{' '}
            <span className="text-primary">ofertă personalizată</span> pentru vehiculul tău.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
            <button
              onClick={handleGetQuote}
              className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 flex items-center justify-center text-sm sm:text-base"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Sună Acum
            </button>
            
            <button
              onClick={handleScheduleVisit}
              className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 flex items-center justify-center text-sm sm:text-base"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Programează Vizita
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-primary/10 backdrop-blur-sm rounded-full mb-3 sm:mb-4 shadow-glass">
              <Phone className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary" />
            </div>
            <h3 className="font-poppins font-semibold text-lg sm:text-xl mb-2 text-white">
              Răspuns Rapid
            </h3>
            <p className="font-inter text-text-muted text-sm sm:text-base">
              Răspundem în maxim 2 ore
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-primary/10 backdrop-blur-sm rounded-full mb-3 sm:mb-4 shadow-glass">
              <Calendar className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary" />
            </div>
            <h3 className="font-poppins font-semibold text-lg sm:text-xl mb-2 text-white">
              Programare Flexibilă
            </h3>
            <p className="font-inter text-text-muted text-sm sm:text-base">
              Găsim cea mai bună dată pentru tine
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-primary/10 backdrop-blur-sm rounded-full mb-3 sm:mb-4 shadow-glass">
              <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary" />
            </div>
            <h3 className="font-poppins font-semibold text-lg sm:text-xl mb-2 text-white">
              Consultație Gratuită
            </h3>
            <p className="font-inter text-text-muted text-sm sm:text-base">
              Evaluare și sfaturi fără cost
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
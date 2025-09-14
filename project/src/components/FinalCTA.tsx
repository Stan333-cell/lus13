import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  const handleGetStarted = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-background-alt via-background-gradient to-background overflow-hidden">
      {/* Spotlight Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/30 via-primary/15 to-transparent rounded-full blur-3xl animate-spotlight opacity-60" />
        <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-gradient-radial from-primary/20 via-primary/8 to-transparent rounded-full blur-2xl animate-float opacity-40" />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl mb-4 text-white px-4">
            Pregătit să Îți Transformi Mașina?
          </h2>
          
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted mb-8 sm:mb-10 mt-4 sm:mt-6 px-4">
            Nu mai aștepta! Contactează-ne astăzi pentru o consultație gratuită.
          </p>
          
          <button
            onClick={handleGetStarted}
            className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 inline-flex items-center justify-center animate-glow text-sm sm:text-base"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Începe Acum
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
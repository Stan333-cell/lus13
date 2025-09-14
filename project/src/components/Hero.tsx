import React from 'react';
import { Play, ArrowDown, Shield, Award, Star } from 'lucide-react';

const Hero = () => {
  const handleBookNow = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      // Trigger toast notification
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const scrollToGallery = () => {
    const gallery = document.querySelector('#gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          {/* TODO: Replace with actual hero video */}
          <source src="videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      {/* Spotlight Effect */}
      <div className="absolute inset-0 z-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/30 via-primary/10 to-transparent rounded-full blur-3xl animate-spotlight opacity-40" />
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-alt to-transparent z-5" />

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-poppins font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-6 sm:mb-8 animate-fade-in leading-tight">
          Redă Strălucirea
          <span className="text-primary block">Mașinii Tale</span>
        </h1>
        
        <p className="font-inter text-base sm:text-lg md:text-xl text-text-muted mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto animate-slide-up leading-relaxed px-2">
          Transformăm fiecare detaliu al mașinii tale, astfel încât să te bucuri din nou de fiecare drum.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center animate-slide-up px-4">
          <button
            onClick={handleBookNow}
            className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 hover:shadow-gold-lg hover:scale-105 text-sm sm:text-base"
          >
            Consultație Gratuită
          </button>
          
          <button
            onClick={scrollToGallery}
            className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 flex items-center justify-center text-sm sm:text-base"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            Proiectele Noastre
          </button>
        </div>
      </div>

      </section>
  );
};

export default Hero;
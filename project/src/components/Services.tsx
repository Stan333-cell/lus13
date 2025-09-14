import React from 'react';
import { Car, Sparkles, Shield, Wrench, Zap, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'DETAILING AUTO',
      subtitle: 'Exterior & Interior',
      description: 'Spălare profesională, degresare, aplicare ceară de protecție',
      image: 'images/detailing.jpg',
    },
    {
      icon: Shield,
      title: 'PROTECȚIE CERAMICĂ',
      subtitle: 'Coating Premium',
      description: 'Protecție CARLEXX certificată, durabilitate 2-5 ani',
      image: 'images/ceramic.jpg',
    },
    {
      icon: Sparkles,
      title: 'POLISH AUTO',
      subtitle: 'Corecție Lac & Luciu',
      description: 'Polish profesional pentru eliminarea zgârieturilor fine și redarea luciului original al vopselei',
      image: 'images/polish.jpg',
    },
    {
      icon: Palette,
      title: 'RECONDIȚIONARE FARURI',
      subtitle: 'Protecție & Claritate',
      description: 'Polish în 1–3 pași pentru eliminarea zgârieturilor și oxidării',
      image: 'images/faruri.jpg',
    },
    {
      icon: Wrench,
      title: 'RETAPIȚARE PLAFOANE',
      subtitle: 'Interior Premium',
      description: 'Recondiționare plafon cu materiale de calitate superioară',
      image: 'images/plafon.jpg',
    },
    {
      icon: Zap,
      title: 'STELUTE',
      subtitle: 'Iluminare Ambient',
      description: 'Instalare steluțe LED pentru un efect premium de tip “sky roof”',
      image: 'images/stelute.jpg',
    },
  ];

  const handleBookService = (serviceName: string) => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: `Numărul de telefon a fost copiat pentru ${serviceName}!` } 
      }));
    }
  };

  return (
    <section id="services" className="relative py-24 bg-background-alt bg-carbon-fiber overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background-alt via-background-gradient to-background-alt" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-4">
            Serviciile <span className="text-primary">Noastre</span>
          </h2>
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-2xl mx-auto mt-4 sm:mt-6 px-4">
            Oferim servicii complete de detailing auto pentru a-ți restabili mașina la standardele unui showroom
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer shadow-elevated hover:shadow-gold-lg transition-all duration-500 hover:scale-105 animate-float"
                onClick={() => handleBookService(service.title)}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-black/70 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-500"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  {/* Icon */}
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 backdrop-blur-sm rounded-full shadow-glass">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                  </div>

                  {/* Title */}
                  <div className="mb-2">
                    <h3 className="font-poppins font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-poppins font-medium text-primary text-sm sm:text-base lg:text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description - Shows on hover */}
                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="font-inter text-text-muted text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-primary font-inter font-medium text-xs sm:text-sm">
                      Află Mai Multe
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-xl sm:rounded-2xl transition-all duration-300 group-hover:shadow-spotlight"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
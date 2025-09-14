import React from 'react';
import { Star, Crown, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      icon: Star,
      name: 'Bronze',
      subtitle: 'Protecție Esențială',
      description: 'Pachetul de bază pentru menținerea aspectului impecabil al vehiculului tău.',
      price: '450',
      features: [
        'Spălare completă și decontaminare',
        'Corecție lac în 1 etapă',
        'Protecție cu ceară premium',
        'Curățare profundă interior',
        'Restaurare jante & anvelope'
      ],
      buttonText: 'Alege Pachet',
      isPopular: false,
      borderColor: 'border-gray-600',
      buttonStyle: 'border-2 border-primary text-primary hover:bg-primary hover:text-background'
    },
    {
      icon: Crown,
      name: 'Silver',
      subtitle: 'Îmbunătățire Premium',
      description: 'O îmbunătățire completă cu protecție avansată și finisaje vizuale spectaculoase.',
      price: '850',
      features: [
        'Include tot ce oferă pachetul Bronze',
        'Corecție lac în mai multe etape',
        'Aplicare coating ceramic',
        'Protecție profesională pentru interior',
        'Detailing compartiment motor',
        'Garanție extinsă 12 luni'
      ],
      buttonText: 'Alege Pachet',
      isPopular: true,
      borderColor: 'border-primary',
      buttonStyle: 'bg-primary hover:bg-accent-hover text-background'
    },
    {
      icon: Zap,
      name: 'Gold',
      subtitle: 'Lux Fără Compromis',
      description: 'Cel mai înalt nivel de îngrijire auto, personalizat complet pentru nevoile mașinii tale.',
      price: '2500',
      features: [
        'Include tot ce oferă pachetul Silver',
        'Instalare folie Paint Protection Film (PPF)',
        'Sistem avansat de coating ceramic premium',
        'Protecție completă pentru interior',
        'Detailing de nivel de showroom',
        'Garanție completă 5 ani'
      ],
      buttonText: 'Alege Pachet',
      isPopular: false,
      borderColor: 'border-gray-600',
      buttonStyle: 'border-2 border-primary text-primary hover:bg-primary hover:text-background'
    },
    {
      icon: Star,
      name: 'CORRECTION',
      subtitle: 'Restaurare Completă',
      description: 'Pachetul nostru premium pentru restaurarea completă a vopselei mașinii tale.',
      price: '1500',
      features: [
        'Degresare & decontaminare completă',
        'Polish în 2 pași pentru eliminarea zgarieturilor',
        'Protecție ceramică 6 luni',
        'Correzione 50-60% zgârieturi fine',
        'Tratare anvelope și jante'
      ],
      buttonText: 'Alege Pachet',
      isPopular: false,
      borderColor: 'border-gray-600',
      buttonStyle: 'border-2 border-primary text-primary hover:bg-primary hover:text-background'
    }
  ];

  const handleBookPackage = (packageName: string) => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: `Numărul de telefon a fost copiat pentru pachetul ${packageName}!` } 
      }));
    }
  };

  return (
    <section id="pricing" className="relative py-24 bg-gradient-to-br from-background-alt via-background-gradient to-background bg-carbon-fiber overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background-alt/90 via-background-gradient/80 to-background/90" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float opacity-60" />
      <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-primary/15 rounded-full blur-3xl animate-pulse opacity-40" />
      <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-primary/8 rounded-full blur-xl opacity-50" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-4">
            Alege Nivelul Ideal de <span className="text-primary">Îngrijire</span>
          </h2>
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-4xl mx-auto mt-4 sm:mt-6 px-4">
            Alege nivelul ideal de îngrijire pentru mașina ta, de la întreținere esențială până la 
            perfecțiune de nivelul unui showroom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto relative z-10">
          {packages.map((pkg, index) => {
            const IconComponent = pkg.icon;
            return (
              <div 
                key={index}
                className={`relative bg-card-elevated/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-elevated hover:shadow-gold-lg transition-all duration-300 hover:-translate-y-2 border border-card-glass hover:border-primary/30 ${pkg.isPopular ? 'animate-glow' : ''}`}
              >
                {/* Popular Badge */}
                {pkg.isPopular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-background px-3 sm:px-4 py-1 rounded-full font-poppins font-semibold text-xs sm:text-sm shadow-gold animate-pulse">
                      POPULAR
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full mb-4 sm:mb-6 shadow-glass ${pkg.isPopular ? 'bg-primary animate-pulse' : 'bg-gray-700/80 backdrop-blur-sm'}`}>
                  <IconComponent className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 ${pkg.isPopular ? 'text-background' : 'text-primary'}`} />
                </div>

                {/* Package Info */}
                <div className="mb-4 sm:mb-6">
                  <h3 className="font-poppins font-bold text-xl sm:text-2xl text-white mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-primary font-inter font-medium mb-2 sm:mb-3 text-sm sm:text-base">
                    {pkg.subtitle}
                  </p>
                  <p className="font-inter text-text-muted text-xs sm:text-sm leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                      <span className="font-inter text-text-muted text-xs sm:text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="text-center mb-4 sm:mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-xs sm:text-sm font-inter font-medium text-text-muted mr-1 sm:mr-2">DE LA</span>
                    <span className="text-2xl sm:text-3xl font-poppins font-bold text-primary">{pkg.price}</span>
                    <span className="text-sm sm:text-lg font-poppins font-medium text-text-muted ml-1 sm:ml-2">lei</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleBookPackage(pkg.name)}
                  className={`w-full font-poppins font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl transition-all duration-300 hover:shadow-gold-lg flex items-center justify-center backdrop-blur-sm text-sm sm:text-base ${pkg.buttonStyle}`}
                >
                  Află Mai Multe
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16 relative z-10">
          <p className="font-inter text-text-muted mb-4 sm:mb-6 text-sm sm:text-base px-4">
            Fiecare mașină este unică. Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
          </p>
          <button
            onClick={() => handleBookPackage('Consultație')}
            className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 text-sm sm:text-base"
          >
            Contactează-ne
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;
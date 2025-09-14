import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Alexandru Popescu',
      location: 'Suceava',
      rating: 5,
      text: 'Am fost uimit de calitatea serviciilor! Mașina mea arată ca nouă după detailing-ul complet. Recomand cu încredere!',
      service: 'Pachet CORRECTION',
    },
    {
      name: 'Maria Ionescu',
      location: 'Botoșani',
      rating: 5,
      text: 'Professionalism de excepție! Au venit la domiciliu și au făcut o treabă impecabilă. Ceramic coating-ul e fantastic!',
      service: 'Ceramic Coating',
    },
    {
      name: 'Radu Georgescu',
      location: 'Iași',
      rating: 5,
      text: 'Sunt client fidel de 3 ani. Mereu sunt mulțumit de rezultate. Echipa LUS știe ce face!',
      service: 'Detailing Interior',
    },
    {
      name: 'Elena Popa',
      location: 'Suceava',
      rating: 5,
      text: 'Farurile restaurate arată incredibil! Serviciu rapid și profesionist. Mă întorc cu siguranță!',
      service: 'Restaurare Faruri',
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="relative py-24 bg-background-alt overflow-hidden">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 bg-carbon-fiber opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-background-alt/90 via-background-gradient/80 to-background/90" />
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/8 rounded-full blur-2xl animate-float opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary/12 rounded-full blur-3xl animate-pulse opacity-40" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-4">
            Ce Spun <span className="text-primary">Clienții</span>
          </h2>
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-2xl mx-auto mt-4 sm:mt-6 px-4">
            Peste 500 de clienți mulțumiți care ne recomandă cu încredere
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-card-elevated/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-elevated border border-card-glass">
            <div className="text-center mb-6 sm:mb-8">
              <div className="flex justify-center mb-3 sm:mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      i < testimonials[currentIndex].rating
                        ? 'text-primary fill-current'
                        : 'text-gray-400'
                    }`}
                  />
                ))}
              </div>
              
              <blockquote className="font-inter text-base sm:text-lg md:text-xl text-text-muted mb-6 sm:mb-8 italic leading-relaxed">
                "{testimonials[currentIndex].text}"
              </blockquote>
              
              <div>
                <div className="font-poppins font-semibold text-white text-base sm:text-lg">
                  {testimonials[currentIndex].name}
                </div>
                <div className="font-inter text-text-muted text-sm sm:text-base">
                  {testimonials[currentIndex].location} • {testimonials[currentIndex].service}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-3 sm:-translate-x-4 bg-primary hover:bg-accent-hover text-background rounded-full p-2 sm:p-3 transition-all duration-200 shadow-gold hover:shadow-gold-lg"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-3 sm:translate-x-4 bg-primary hover:bg-accent-hover text-background rounded-full p-2 sm:p-3 transition-all duration-200 shadow-gold hover:shadow-gold-lg"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
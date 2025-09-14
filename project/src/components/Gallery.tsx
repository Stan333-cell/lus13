import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeAfterImages = [
    {
      before: 'images/before.jpg',
      after: 'images/after.jpg',
      title: 'Detailing Exterior - Compartiment motor',
      description: 'Transformare completă motor'
    },
    {
      before: 'https://images.pexels.com/photos/6872665/pexels-photo-6872665.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Detailing Interior - Tapițerie',
      description: 'Curățare profundă interior'
    },
    {
      before: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3612194/pexels-photo-3612194.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Correzione Vopsea - Polish',
      description: 'Eliminare zgârieturi și defecte'
    }
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setSliderPosition(50); // Reset slider position
  };

  const currentImage = beforeAfterImages[currentSlide];

  return (
    <section id="gallery" className="relative py-24 bg-background overflow-hidden">
      {/* Spotlight Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-radial from-primary/25 via-primary/10 to-transparent rounded-full blur-3xl animate-spotlight opacity-50" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-radial from-primary/15 via-primary/5 to-transparent rounded-full blur-2xl opacity-30" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-radial from-primary/20 via-primary/8 to-transparent rounded-full blur-xl opacity-40" />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8">
        {/* Before/After Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 px-4">
            Vezi <span className="text-primary">Transformarea</span>
          </h2>
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-3xl mx-auto mt-4 sm:mt-6 mb-8 sm:mb-12 lg:mb-16 px-4">
            Descoperă diferența spectaculoasă făcută de experții noștri în detailing. Trage 
            slider-ul pentru a vedea înainte și după.
          </p>
        </div>

        {/* Before/After Slider */}
        <div className="max-w-5xl mx-auto mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <div className="relative bg-card-elevated/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl overflow-hidden shadow-gold-lg border border-card-glass">
            <div 
              ref={containerRef}
              className="relative h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[500px] cursor-ew-resize select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Before Image */}
              <div className="absolute inset-0">
                <img
                  src={currentImage.before}
                  alt="Before"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 lg:top-6 lg:left-6 bg-gray-800/90 backdrop-blur-md rounded-full px-3 py-1 sm:px-4 sm:py-2 shadow-glass">
                  <span className="font-poppins font-bold text-white text-xs sm:text-sm">ÎNAINTE</span>
                </div>
              </div>

              {/* After Image */}
              <div 
                className="absolute inset-0 overflow-hidden shadow-spotlight"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentImage.after}
                  alt="After"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 bg-primary/90 backdrop-blur-md rounded-full px-3 py-1 sm:px-4 sm:py-2 shadow-gold">
                  <span className="font-poppins font-bold text-background text-xs sm:text-sm">DUPĂ</span>
                </div>
              </div>

              {/* Slider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                {/* Slider Handle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-white rounded-full shadow-gold-lg flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform duration-200 animate-glow">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-primary rounded-full flex items-center justify-center">
                    <div className="flex space-x-0.5">
                      <div className="w-0.5 h-2 sm:h-2.5 lg:h-3 bg-white rounded-full"></div>
                      <div className="w-0.5 h-2 sm:h-2.5 lg:h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison Text */}
              <div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-md rounded-full px-3 sm:px-4 lg:px-6 py-1 sm:py-2 shadow-glass">
                <span className="font-inter text-white text-xs sm:text-sm">← Trage pentru a compara →</span>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-3 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full p-2 sm:p-2.5 lg:p-3 transition-all duration-200 z-20 shadow-glass hover:shadow-gold"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-3 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full p-2 sm:p-2.5 lg:p-3 transition-all duration-200 z-20 shadow-glass hover:shadow-gold"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              </button>
            </div>

            {/* Slide Info */}
            <div className="p-4 sm:p-6 text-center">
              <h3 className="font-poppins font-bold text-lg sm:text-xl text-white mb-2">
                {currentImage.title}
              </h3>
              <p className="font-inter text-text-muted text-sm sm:text-base">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-4 sm:mt-6 space-x-2">
            {beforeAfterImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-primary scale-125' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Vezi Galeria Button */}
          <div className="text-center mt-6 sm:mt-8">
            <button
              onClick={() => {
                // You can modify this to open a modal, navigate to a gallery page, or scroll to another section
                window.open('https://www.facebook.com/lusdetailing/photos', '_blank');
              }}
              className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 text-sm sm:text-base"
            >
              Vezi Galeria
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
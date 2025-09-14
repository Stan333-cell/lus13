import React from 'react';

interface SpotlightEffectProps {
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

const SpotlightEffect: React.FC<SpotlightEffectProps> = ({ 
  className = '', 
  intensity = 'medium' 
}) => {
  const intensityClasses = {
    low: 'opacity-20',
    medium: 'opacity-30',
    high: 'opacity-50'
  };

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {/* Main spotlight */}
      <div 
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-primary/40 via-primary/20 to-transparent rounded-full blur-3xl animate-spotlight ${intensityClasses[intensity]}`}
      />
      
      {/* Secondary glow */}
      <div 
        className={`absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-radial from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl animate-pulse ${intensityClasses[intensity]}`}
      />
      
      {/* Accent light */}
      <div 
        className={`absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-radial from-primary/15 via-primary/5 to-transparent rounded-full blur-xl ${intensityClasses[intensity]}`}
      />
    </div>
  );
};

export default SpotlightEffect;
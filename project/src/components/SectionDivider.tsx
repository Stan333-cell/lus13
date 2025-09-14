import React from 'react';

interface SectionDividerProps {
  type?: 'diagonal' | 'wave' | 'gradient';
  direction?: 'up' | 'down';
  className?: string;
}

const SectionDivider: React.FC<SectionDividerProps> = ({ 
  type = 'diagonal', 
  direction = 'down',
  className = '' 
}) => {
  if (type === 'diagonal') {
    return (
      <div className={`relative h-16 overflow-hidden ${className}`}>
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent transform ${
            direction === 'down' ? 'skew-y-1' : '-skew-y-1'
          }`}
        />
        <div 
          className={`absolute inset-0 bg-background transform ${
            direction === 'down' ? 'skew-y-2' : '-skew-y-2'
          } translate-y-4`}
        />
      </div>
    );
  }

  if (type === 'wave') {
    return (
      <div className={`relative h-16 ${className}`}>
        <svg
          className="absolute bottom-0 w-full h-16"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d={direction === 'down' 
              ? "M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              : "M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,106.7C960,117,1056,139,1152,133.3C1248,128,1344,96,1392,80L1440,64V0H1392C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0H0V96Z"
            }
            className="fill-primary/10"
          />
        </svg>
      </div>
    );
  }

  // Gradient type
  return (
    <div className={`h-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent ${className}`} />
  );
};

export default SectionDivider;
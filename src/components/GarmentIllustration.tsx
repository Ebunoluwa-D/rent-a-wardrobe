import React from 'react';
import { GarmentVisualKind } from '../types';

interface GarmentIllustrationProps {
  visual: GarmentVisualKind;
  className?: string;
}

export const GarmentIllustration: React.FC<GarmentIllustrationProps> = ({
  visual,
  className = 'w-full h-full',
}) => {
  switch (visual) {
    case 'suit-charcoal':
      return <SuitCoatSVG color="#343434" innerColor="#232323" className={className} />;
    case 'suit-navy':
      return <SuitCoatSVG color="#20304F" innerColor="#152138" className={className} />;
    case 'suit-slate':
      return <SuitCoatSVG color="#696E75" innerColor="#4E5359" className={className} />;
    case 'suit-sand':
      return <SuitCoatSVG color="#BEB095" innerColor="#9D8F74" className={className} />;
    case 'blazer-black':
      return <BlazerSVG color="#1D1D1D" innerColor="#101010" className={className} />;
    case 'shirt-white':
      return <ShirtSVG className={className} />;
    case 'set-chino':
      return <ChinoOvershirtSVG className={className} />;
    case 'dress-olive':
      return <MidiDressSVG color="#59634D" trimColor="#434C39" className={className} />;
    case 'dress-wine':
      return <MidiDressSVG color="#6E242B" trimColor="#51191E" className={className} />;
    case 'set-blouse-skirt':
      return <BlouseSkirtSVG className={className} />;
  }
};

const SuitCoatSVG: React.FC<{ color: string; innerColor: string; className?: string }> = ({
  color,
  innerColor,
  className,
}) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    {/* Sleeves + Body */}
    <path
      d="M52 24 L26 36 L16 80 L34 84 L38 62 L38 138 L102 138 L102 62 L106 84 L124 80 L114 36 L88 24 Z"
      fill={color}
    />
    {/* V-neck lapel / inner */}
    <path d="M53 24 L70 62 L87 24 L79 24 L70 46 L61 24 Z" fill={innerColor} />
    {/* Center seam */}
    <line x1="70" y1="62" x2="70" y2="138" stroke={innerColor} strokeWidth="1.5" strokeOpacity="0.45" />
    {/* Single button */}
    <circle cx="75" cy="96" r="2.6" fill={innerColor} />
  </svg>
);

const BlazerSVG: React.FC<{ color: string; innerColor: string; className?: string }> = ({
  color,
  innerColor,
  className,
}) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    <path
      d="M52 34 L28 45 L18 86 L36 90 L40 70 L40 124 L100 124 L100 70 L104 90 L122 86 L112 45 L88 34 Z"
      fill={color}
    />
    <path d="M54 34 L70 72 L86 34 L78 34 L70 55 L62 34 Z" fill={innerColor} />
    <line x1="70" y1="72" x2="70" y2="124" stroke="#333333" strokeWidth="1.2" strokeOpacity="0.6" />
  </svg>
);

const ShirtSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    <path
      d="M53 26 L27 38 L17 82 L35 86 L39 64 L39 136 L101 136 L101 64 L105 86 L123 82 L113 38 L87 26 Z"
      fill="#F9F8F5"
      stroke="#CFCBC2"
      strokeWidth="1.5"
    />
    <path d="M55 26 L70 52 L85 26" stroke="#CFCBC2" strokeWidth="1.5" fill="none" />
    <line x1="70" y1="52" x2="70" y2="136" stroke="#DFDBD2" strokeWidth="1.2" />
  </svg>
);

const ChinoOvershirtSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    <path
      d="M53 26 L27 38 L17 80 L35 84 L39 62 L39 136 L101 136 L101 62 L105 84 L123 80 L113 38 L87 26 Z"
      fill="#A59574"
    />
    <path d="M55 26 L70 50 L85 26" stroke="#857659" strokeWidth="1.8" fill="none" />
    <line x1="70" y1="50" x2="70" y2="136" stroke="#857659" strokeWidth="1.5" strokeOpacity="0.55" />
  </svg>
);

const MidiDressSVG: React.FC<{ color: string; trimColor: string; className?: string }> = ({
  color,
  trimColor,
  className,
}) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    {/* Top bodice */}
    <path d="M53 22 L87 22 L91 60 L49 60 Z" fill={color} />
    {/* V neck cutout */}
    <path d="M57 22 L70 46 L83 22" stroke={trimColor} strokeWidth="2.2" fill="none" />
    {/* Waistband */}
    <rect x="49" y="57" width="42" height="4" fill={trimColor} />
    {/* A-line skirt */}
    <path d="M49 61 L91 61 L106 142 L34 142 Z" fill={color} />
  </svg>
);

const BlouseSkirtSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 140 160" fill="none" className={className} aria-hidden="true">
    {/* Blouse */}
    <path d="M53 22 L87 22 L91 60 L49 60 Z" fill="#E0DDD4" />
    <path d="M57 22 L70 46 L83 22" stroke="#BDB8AC" strokeWidth="2.2" fill="none" />
    {/* Skirt */}
    <path d="M49 60 L91 60 L105 142 L35 142 Z" fill="#D4CFC3" />
    <line x1="49" y1="60" x2="91" y2="60" stroke="#BDB8AC" strokeWidth="1.5" />
  </svg>
);

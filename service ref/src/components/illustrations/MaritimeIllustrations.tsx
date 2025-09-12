import React from 'react';

export const ShipNavigationSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ocean Background */}
    <rect width="400" height="300" fill="url(#oceanGradient)" />
    
    {/* Waves */}
    <path d="M0 200 Q100 180 200 200 T400 200 V300 H0 Z" fill="url(#waveGradient)" opacity="0.7" />
    <path d="M0 220 Q100 200 200 220 T400 220 V300 H0 Z" fill="url(#waveGradient2)" opacity="0.5" />
    
    {/* Ship */}
    <g transform="translate(150, 160)">
      <ellipse cx="50" cy="30" rx="60" ry="8" fill="#2563eb" opacity="0.3" />
      <rect x="10" y="10" width="80" height="20" rx="10" fill="#1e40af" />
      <rect x="20" y="5" width="15" height="10" fill="#3b82f6" />
      <rect x="40" y="0" width="3" height="15" fill="#64748b" />
      <rect x="60" y="5" width="15" height="10" fill="#3b82f6" />
      <circle cx="25" cy="15" r="2" fill="#fbbf24" />
      <circle cx="70" cy="15" r="2" fill="#fbbf24" />
    </g>
    
    {/* Compass */}
    <g transform="translate(320, 50)">
      <circle cx="0" cy="0" r="25" fill="#fbbf24" opacity="0.9" />
      <circle cx="0" cy="0" r="20" fill="#f59e0b" />
      <polygon points="0,-15 5,0 0,15 -5,0" fill="#dc2626" />
      <circle cx="0" cy="0" r="3" fill="#374151" />
    </g>
    
    {/* Clouds */}
    <g opacity="0.6">
      <ellipse cx="80" cy="60" rx="20" ry="12" fill="white" />
      <ellipse cx="95" cy="60" rx="25" ry="15" fill="white" />
      <ellipse cx="110" cy="60" rx="20" ry="12" fill="white" />
    </g>
    
    <defs>
      <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0ea5e9" />
        <stop offset="100%" stopColor="#0284c7" />
      </linearGradient>
      <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
      <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0369a1" />
        <stop offset="100%" stopColor="#075985" />
      </linearGradient>
    </defs>
  </svg>
);

export const TrainingClassSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background */}
    <rect width="400" height="300" fill="url(#classroomGradient)" />
    
    {/* Whiteboard */}
    <rect x="50" y="50" width="120" height="80" rx="5" fill="white" stroke="#e5e7eb" strokeWidth="2" />
    <line x1="70" y1="70" x2="150" y2="70" stroke="#3b82f6" strokeWidth="2" />
    <line x1="70" y1="85" x2="140" y2="85" stroke="#3b82f6" strokeWidth="2" />
    <line x1="70" y1="100" x2="130" y2="100" stroke="#3b82f6" strokeWidth="2" />
    
    {/* Instructor */}
    <g transform="translate(200, 120)">
      <circle cx="0" cy="-20" r="12" fill="#fbbf24" />
      <rect x="-8" y="-10" width="16" height="25" rx="3" fill="#3b82f6" />
      <rect x="-6" y="15" width="5" height="15" fill="#1f2937" />
      <rect x="1" y="15" width="5" height="15" fill="#1f2937" />
      <line x1="-15" y1="0" x2="-25" y2="-10" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
    </g>
    
    {/* Students */}
    <g transform="translate(280, 140)">
      <circle cx="0" cy="-15" r="8" fill="#f87171" />
      <rect x="-6" y="-8" width="12" height="18" rx="2" fill="#10b981" />
      <rect x="-4" y="10" width="3" height="12" fill="#1f2937" />
      <rect x="1" y="10" width="3" height="12" fill="#1f2937" />
    </g>
    
    <g transform="translate(320, 145)">
      <circle cx="0" cy="-15" r="8" fill="#a78bfa" />
      <rect x="-6" y="-8" width="12" height="18" rx="2" fill="#f59e0b" />
      <rect x="-4" y="10" width="3" height="12" fill="#1f2937" />
      <rect x="1" y="10" width="3" height="12" fill="#1f2937" />
    </g>
    
    {/* Books */}
    <g transform="translate(100, 200)">
      <rect x="0" y="0" width="15" height="20" fill="#dc2626" />
      <rect x="18" y="-2" width="15" height="20" fill="#2563eb" />
      <rect x="36" y="1" width="15" height="20" fill="#059669" />
    </g>
    
    {/* Floating Elements */}
    <circle cx="350" cy="80" r="4" fill="#fbbf24" opacity="0.7" />
    <circle cx="320" cy="60" r="3" fill="#3b82f6" opacity="0.7" />
    <circle cx="370" cy="100" r="2" fill="#10b981" opacity="0.7" />
    
    <defs>
      <linearGradient id="classroomGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f0f9ff" />
        <stop offset="100%" stopColor="#e0f2fe" />
      </linearGradient>
    </defs>
  </svg>
);

export const CertificationSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background */}
    <rect width="400" height="300" fill="url(#certGradient)" />
    
    {/* Certificate */}
    <g transform="translate(150, 100)">
      <rect x="0" y="0" width="100" height="80" rx="5" fill="white" stroke="#d1d5db" strokeWidth="2" />
      <rect x="10" y="10" width="80" height="5" fill="#3b82f6" />
      <rect x="10" y="25" width="60" height="2" fill="#6b7280" />
      <rect x="10" y="35" width="70" height="2" fill="#6b7280" />
      <rect x="10" y="45" width="50" height="2" fill="#6b7280" />
      
      {/* Seal */}
      <circle cx="75" cy="60" r="8" fill="#fbbf24" />
      <circle cx="75" cy="60" r="5" fill="#f59e0b" />
      <polygon points="75,55 77,60 75,65 73,60" fill="#dc2626" />
    </g>
    
    {/* Person with certificate */}
    <g transform="translate(100, 150)">
      <circle cx="0" cy="-25" r="15" fill="#fbbf24" />
      <rect x="-10" y="-12" width="20" height="30" rx="4" fill="#3b82f6" />
      <rect x="-8" y="18" width="6" height="20" fill="#1f2937" />
      <rect x="2" y="18" width="6" height="20" fill="#1f2937" />
      
      {/* Arms holding certificate */}
      <line x1="-20" y1="0" x2="-35" y2="-5" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <line x1="20" y1="0" x2="35" y2="-5" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    </g>
    
    {/* Trophy */}
    <g transform="translate(320, 180)">
      <rect x="-8" y="0" width="16" height="20" fill="#fbbf24" />
      <ellipse cx="0" cy="0" rx="12" ry="8" fill="#f59e0b" />
      <rect x="-2" y="20" width="4" height="10" fill="#92400e" />
      <rect x="-6" y="30" width="12" height="3" fill="#92400e" />
      <circle cx="-15" cy="5" r="3" fill="#fbbf24" />
      <circle cx="15" cy="5" r="3" fill="#fbbf24" />
    </g>
    
    {/* Stars */}
    <g fill="#fbbf24" opacity="0.8">
      <polygon points="50,50 52,56 58,56 53,60 55,66 50,62 45,66 47,60 42,56 48,56" />
      <polygon points="350,120 351,124 355,124 352,127 353,131 350,128 347,131 348,127 345,124 349,124" />
      <polygon points="80,80 81,83 84,83 82,85 83,88 80,86 77,88 78,85 76,83 79,83" />
    </g>
    
    <defs>
      <linearGradient id="certGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
    </defs>
  </svg>
);

export const ITConsultingSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background */}
    <rect width="400" height="300" fill="url(#techGradient)" />
    
    {/* Laptop */}
    <g transform="translate(150, 150)">
      <rect x="0" y="0" width="100" height="60" rx="5" fill="#374151" />
      <rect x="5" y="5" width="90" height="50" fill="#1f2937" />
      <rect x="10" y="10" width="80" height="35" fill="#0ea5e9" />
      
      {/* Code lines */}
      <rect x="15" y="15" width="30" height="2" fill="#10b981" />
      <rect x="15" y="20" width="40" height="2" fill="#f59e0b" />
      <rect x="15" y="25" width="25" height="2" fill="#ec4899" />
      <rect x="15" y="30" width="35" height="2" fill="#8b5cf6" />
      
      {/* Keyboard */}
      <rect x="0" y="60" width="100" height="8" rx="2" fill="#6b7280" />
    </g>
    
    {/* Person */}
    <g transform="translate(100, 120)">
      <circle cx="0" cy="-20" r="12" fill="#fbbf24" />
      <rect x="-8" y="-10" width="16" height="25" rx="3" fill="#3b82f6" />
      <rect x="-6" y="15" width="5" height="15" fill="#1f2937" />
      <rect x="1" y="15" width="5" height="15" fill="#1f2937" />
      
      {/* Arms */}
      <line x1="-15" y1="0" x2="-25" y2="10" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      <line x1="15" y1="0" x2="25" y2="10" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
    </g>
    
    {/* Floating Tech Icons */}
    <g opacity="0.7">
      <rect x="320" y="80" width="20" height="20" rx="3" fill="#10b981" />
      <circle cx="330" cy="90" r="3" fill="white" />
      
      <circle cx="350" cy="120" r="10" fill="#3b82f6" />
      <rect x="346" y="116" width="8" height="8" rx="1" fill="white" />
      
      <polygon points="300,150 310,140 320,150 310,160" fill="#f59e0b" />
    </g>
    
    {/* Network Connections */}
    <g stroke="#6b7280" strokeWidth="2" opacity="0.5">
      <line x1="280" y1="100" x2="320" y2="90" strokeDasharray="5,5" />
      <line x1="290" y1="130" x2="340" y2="120" strokeDasharray="5,5" />
      <line x1="310" y1="160" x2="350" y2="140" strokeDasharray="5,5" />
    </g>
    
    <defs>
      <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
    </defs>
  </svg>
);

export const JobPlacementSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background */}
    <rect width="400" height="300" fill="url(#jobGradient)" />
    
    {/* Building */}
    <g transform="translate(250, 100)">
      <rect x="0" y="0" width="80" height="120" fill="#374151" />
      <rect x="10" y="10" width="12" height="15" fill="#fbbf24" />
      <rect x="30" y="10" width="12" height="15" fill="#fbbf24" />
      <rect x="50" y="10" width="12" height="15" fill="#fbbf24" />
      <rect x="10" y="35" width="12" height="15" fill="#fbbf24" />
      <rect x="30" y="35" width="12" height="15" fill="#fbbf24" />
      <rect x="50" y="35" width="12" height="15" fill="#fbbf24" />
      <rect x="30" y="100" width="20" height="20" fill="#1f2937" />
    </g>
    
    {/* Person walking to building */}
    <g transform="translate(150, 180)">
      <circle cx="0" cy="-20" r="12" fill="#fbbf24" />
      <rect x="-8" y="-10" width="16" height="25" rx="3" fill="#3b82f6" />
      <rect x="-6" y="15" width="5" height="15" fill="#1f2937" />
      <rect x="1" y="15" width="5" height="15" fill="#1f2937" />
      
      {/* Briefcase */}
      <rect x="15" y="-5" width="12" height="8" rx="2" fill="#92400e" />
      <rect x="19" y="-7" width="4" height="2" fill="#92400e" />
      
      {/* Arrow pointing to building */}
      <path d="M25 -15 L45 -15 L40 -20 M45 -15 L40 -10" stroke="#10b981" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
    
    {/* Resume/CV */}
    <g transform="translate(80, 120)">
      <rect x="0" y="0" width="40" height="60" rx="3" fill="white" stroke="#d1d5db" strokeWidth="2" />
      <rect x="5" y="8" width="30" height="3" fill="#3b82f6" />
      <rect x="5" y="18" width="25" height="2" fill="#6b7280" />
      <rect x="5" y="25" width="28" height="2" fill="#6b7280" />
      <rect x="5" y="32" width="22" height="2" fill="#6b7280" />
      <rect x="5" y="39" width="26" height="2" fill="#6b7280" />
      <circle cx="30" cy="50" r="3" fill="#10b981" />
      <path d="M28 50 L30 52 L33 48" stroke="white" strokeWidth="1" fill="none" strokeLinecap="round" />
    </g>
    
    {/* Success indicators */}
    <g fill="#10b981" opacity="0.8">
      <circle cx="120" cy="80" r="3" />
      <circle cx="180" cy="60" r="2" />
      <circle cx="220" cy="90" r="4" />
    </g>
    
    {/* Handshake */}
    <g transform="translate(200, 200)">
      <ellipse cx="0" cy="0" rx="15" ry="8" fill="#fbbf24" />
      <ellipse cx="15" cy="0" rx="15" ry="8" fill="#f87171" />
      <rect x="-5" y="-3" width="25" height="6" fill="#10b981" opacity="0.7" />
    </g>
    
    <defs>
      <linearGradient id="jobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ecfdf5" />
        <stop offset="100%" stopColor="#d1fae5" />
      </linearGradient>
    </defs>
  </svg>
);

export const WebDevelopmentSVG: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background */}
    <rect width="400" height="300" fill="url(#webGradient)" />
    
    {/* Monitor */}
    <g transform="translate(150, 100)">
      <rect x="0" y="0" width="120" height="80" rx="5" fill="#374151" />
      <rect x="5" y="5" width="110" height="65" fill="#1f2937" />
      <rect x="10" y="10" width="100" height="55" fill="#0f172a" />
      
      {/* Website mockup */}
      <rect x="15" y="15" width="90" height="8" fill="#3b82f6" />
      <rect x="15" y="28" width="20" height="15" fill="#10b981" />
      <rect x="40" y="28" width="30" height="3" fill="#6b7280" />
      <rect x="40" y="35" width="25" height="3" fill="#6b7280" />
      <rect x="40" y="42" width="35" height="3" fill="#6b7280" />
      <rect x="15" y="50" width="40" height="3" fill="#f59e0b" />
      <rect x="60" y="50" width="30" height="3" fill="#f59e0b" />
      
      {/* Stand */}
      <rect x="55" y="80" width="10" height="15" fill="#6b7280" />
      <rect x="45" y="95" width="30" height="5" rx="2" fill="#6b7280" />
    </g>
    
    {/* Developer */}
    <g transform="translate(100, 150)">
      <circle cx="0" cy="-25" r="15" fill="#fbbf24" />
      <rect x="-10" y="-12" width="20" height="30" rx="4" fill="#8b5cf6" />
      <rect x="-8" y="18" width="6" height="20" fill="#1f2937" />
      <rect x="2" y="18" width="6" height="20" fill="#1f2937" />
      
      {/* Arms typing */}
      <line x1="-20" y1="0" x2="-30" y2="10" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      <line x1="20" y1="0" x2="30" y2="10" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    </g>
    
    {/* Keyboard */}
    <g transform="translate(70, 190)">
      <rect x="0" y="0" width="60" height="15" rx="3" fill="#6b7280" />
      <rect x="5" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="12" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="19" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="26" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="33" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="40" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
      <rect x="47" y="3" width="4" height="4" rx="1" fill="#d1d5db" />
    </g>
    
    {/* Code symbols floating */}
    <g opacity="0.6">
      <text x="320" y="80" fill="#3b82f6" fontSize="20" fontFamily="monospace">&lt;/&gt;</text>
      <text x="300" y="120" fill="#10b981" fontSize="16" fontFamily="monospace">{}</text>
      <text x="340" y="140" fill="#f59e0b" fontSize="18" fontFamily="monospace">[]</text>
      <text x="310" y="160" fill="#ec4899" fontSize="14" fontFamily="monospace">()</text>
    </g>
    
    {/* Browser tabs */}
    <g transform="translate(150, 95)">
      <rect x="0" y="0" width="25" height="8" fill="#3b82f6" />
      <rect x="27" y="0" width="25" height="8" fill="#6b7280" />
      <rect x="54" y="0" width="25" height="8" fill="#6b7280" />
    </g>
    
    <defs>
      <linearGradient id="webGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
    </defs>
  </svg>
);
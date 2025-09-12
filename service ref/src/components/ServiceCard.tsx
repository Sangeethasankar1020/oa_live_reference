import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { 
  ShipNavigationSVG, 
  TrainingClassSVG, 
  CertificationSVG, 
  ITConsultingSVG, 
  JobPlacementSVG, 
  WebDevelopmentSVG 
} from './illustrations/MaritimeIllustrations';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  illustration?: 'navigation' | 'training' | 'certification' | 'it' | 'job' | 'web';
}

const ServiceCard: React.FC<ServiceCardProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  features, 
  gradient,
  illustration
}) => {
  const getIllustration = () => {
    switch (illustration) {
      case 'navigation':
        return <ShipNavigationSVG className="w-full h-full" />;
      case 'training':
        return <TrainingClassSVG className="w-full h-full" />;
      case 'certification':
        return <CertificationSVG className="w-full h-full" />;
      case 'it':
        return <ITConsultingSVG className="w-full h-full" />;
      case 'job':
        return <JobPlacementSVG className="w-full h-full" />;
      case 'web':
        return <WebDevelopmentSVG className="w-full h-full" />;
      default:
        return null;
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden">
      {/* Gradient Background */}
      <div className={`absolute inset-0 ${gradient} opacity-5 group-hover:opacity-15 transition-opacity duration-500`}></div>
      
      {/* Illustration Section */}
      {illustration && (
        <div className="relative h-48 p-6 overflow-hidden">
          <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
            {getIllustration()}
          </div>
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-20"></div>
        </div>
      )}
      
      {/* Content */}
      <div className={`relative p-8 ${illustration ? 'pt-4' : ''}`}>
        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-500">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-6">
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="w-full py-3 px-4 bg-gray-50 text-gray-700 rounded-lg font-medium hover:bg-blue-50 hover:text-blue-600 transition-all duration-500 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg transform group-hover:scale-105">
          Learn More
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full opacity-20 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110"></div>
      <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-blue-200 rounded-full opacity-20 group-hover:opacity-40 transition-all duration-500 group-hover:scale-110"></div>
      
      {/* Animated border */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-colors duration-500"></div>
    </div>
  );
};

export default ServiceCard;
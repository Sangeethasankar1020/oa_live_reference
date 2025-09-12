import React from 'react';
import { MapPin } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-[#034E72] mb-6">Find Us</h3>
      <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ height: '300px' }}>
        {/* Placeholder for map - in a real implementation, you'd integrate with Google Maps or similar */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#00AEFF] to-[#034E72] opacity-10">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-[#034E72] mx-auto mb-2" />
            <p className="text-[#034E72] font-semibold">Interactive Map</p>
            <p className="text-gray-600 text-sm">Ocean Academy Location</p>
          </div>
        </div>
        
        {/* Simulated map pin */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full">
          <div className="bg-[#00AEFF] w-6 h-6 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
      
      <div className="mt-6">
        <div className="flex items-center space-x-3 text-gray-600">
          <MapPin className="w-5 h-5 text-[#00AEFF]" />
          <div>
            <p className="font-semibold text-[#034E72]">Ocean Academy</p>
            <p>No. 45, East Block, B New Street</p>
            <p>Vadapalani Nagar, Chennai - 600026</p>
            <p>Tamil Nadu, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
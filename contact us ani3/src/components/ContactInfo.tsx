import React from 'react';
import { Phone, Mail, Clock, Users, Award, Globe } from 'lucide-react';

const ContactInfo: React.FC = () => {
  const contactDetails = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 9876543210", "+91 9876543211"],
      color: "text-[#00AEFF]"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@oceanacademy.edu", "admissions@oceanacademy.edu"],
      color: "text-[#00AEFF]"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Office Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"],
      color: "text-[#00AEFF]"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Student Support",
      details: ["24/7 Online Help Desk", "Academic Counseling Available", "Career Guidance Services"],
      color: "text-[#00AEFF]"
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 relative overflow-hidden">
      {/* Floating Interactive Elements */}
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-[#00AEFF]/10 to-[#034E72]/10 rounded-full animate-pulse"></div>
      <div className="absolute top-1/2 -left-6 w-12 h-12 bg-[#00AEFF]/5 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-4 right-1/4 w-8 h-8 bg-[#034E72]/10 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
      
      {/* Floating Icons */}
      <div className="absolute top-6 right-6 text-[#00AEFF]/20 animate-float">
        <Award className="w-6 h-6" />
      </div>
      <div className="absolute bottom-8 left-6 text-[#034E72]/20 animate-float" style={{ animationDelay: '1.5s' }}>
        <Globe className="w-5 h-5" />
      </div>
      
      <h2 className="text-3xl font-bold text-[#034E72] mb-8">Get In Touch</h2>
      <div className="space-y-8">
        {contactDetails.map((item, index) => (
          <div key={index} className="flex items-start space-x-4 group hover:transform hover:translate-x-2 transition-all duration-300">
            <div className={`${item.color} bg-blue-50 p-3 rounded-lg group-hover:scale-110 group-hover:bg-[#00AEFF]/10 transition-all duration-300`}>
              {item.icon}
            </div>
            <div>
              <h3 className="font-semibold text-[#034E72] text-lg mb-2 group-hover:text-[#00AEFF] transition-colors duration-300">{item.title}</h3>
              {item.details.map((detail, detailIndex) => (
                <p key={detailIndex} className="text-gray-600 mb-1 group-hover:text-gray-700 transition-colors duration-300">{detail}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
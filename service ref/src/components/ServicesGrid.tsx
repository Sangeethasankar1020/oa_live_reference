import React from 'react';
import ServiceCard from './ServiceCard';
import { 
  BookOpen, 
  Users, 
  Award, 
  Briefcase, 
  Laptop, 
  Compass,
  Anchor,
  GraduationCap
} from 'lucide-react';

const ServicesGrid: React.FC = () => {
  const services = [
    {
      icon: BookOpen,
      title: "IMO Certificate Refreshing",
      description: "Stay compliant with the latest International Maritime Organization standards through our comprehensive certificate refreshing programs.",
      features: [
        "Updated curriculum aligned with latest IMO standards",
        "Flexible scheduling options",
        "Expert instructors with industry experience",
        "Digital certificate management"
      ],
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
      illustration: 'certification' as const
    },
    {
      icon: Users,
      title: "Offshore Maritime Management",
      description: "Develop leadership skills and operational expertise for offshore maritime operations with our specialized management programs.",
      features: [
        "Leadership development training",
        "Risk management strategies",
        "Team coordination techniques",
        "Emergency response protocols"
      ],
      gradient: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      illustration: 'training' as const
    },
    {
      icon: Award,
      title: "Traditional Navigation Simulation Training",
      description: "Master traditional navigation techniques through advanced simulation training programs designed for modern maritime professionals.",
      features: [
        "State-of-the-art simulation equipment",
        "Real-world scenario training",
        "Weather condition simulations",
        "Performance analytics and feedback"
      ],
      gradient: "bg-gradient-to-br from-purple-500 to-purple-600",
      illustration: 'navigation' as const
    },
    {
      icon: Briefcase,
      title: "IT Consulting",
      description: "Leverage technology to enhance maritime operations with our specialized IT consulting services tailored for the maritime industry.",
      features: [
        "Maritime software solutions",
        "System integration services",
        "Digital transformation consulting",
        "Technical support and maintenance"
      ],
      gradient: "bg-gradient-to-br from-orange-500 to-orange-600",
      illustration: 'it' as const
    },
    {
      icon: Laptop,
      title: "Placement Support",
      description: "Connect with leading maritime companies worldwide through our comprehensive placement support and career guidance services.",
      features: [
        "Global job placement network",
        "Resume and interview preparation",
        "Industry connections and partnerships",
        "Career counseling and guidance"
      ],
      gradient: "bg-gradient-to-br from-teal-500 to-teal-600",
      illustration: 'job' as const
    },
    {
      icon: Compass,
      title: "Web Development",
      description: "Modern web solutions designed specifically for maritime businesses, from company websites to complex management systems.",
      features: [
        "Responsive maritime websites",
        "Fleet management systems",
        "Crew management portals",
        "Mobile-friendly applications"
      ],
      gradient: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      illustration: 'web' as const
    }
  ];

  const additionalServices = [
    {
      icon: Anchor,
      title: "Marine Skills Development",
      description: "Comprehensive hands-on training programs to develop practical marine skills with modern equipment and expert guidance.",
      features: [
        "Practical workshop sessions",
        "Equipment handling training",
        "Safety protocol implementation",
        "Skills assessment and certification"
      ]
    },
    {
      icon: GraduationCap,
      title: "Maritime Education Programs",
      description: "Complete educational pathways from basic maritime knowledge to advanced specialized training programs.",
      features: [
        "Structured learning modules",
        "Industry-standard curriculum",
        "Flexible learning schedules",
        "Continuous assessment methods"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-blue-600">Core Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of maritime education and support services 
            designed to advance your career and enhance operational excellence.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
              gradient={service.gradient}
              illustration={service.illustration}
            />
          ))}
        </div>

        {/* Additional Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {additionalServices.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
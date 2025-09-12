import React from 'react';
import Header from './components/Header';
import WebinarBanner from './components/WebinarBanner';
import WebinarPage from './components/WebinarPage';
import { Sparkles, TrendingUp, Users, Zap } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = React.useState<'home' | 'webinar'>('home');
  const [showBanner, setShowBanner] = React.useState(true);

  const handleWebinarClick = () => {
    setCurrentPage('webinar');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  const handleCloseBanner = () => {
    setShowBanner(false);
  };

  if (currentPage === 'webinar') {
    return <WebinarPage onBackClick={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {showBanner && (
        <WebinarBanner 
          onWebinarClick={handleWebinarClick} 
          onClose={handleCloseBanner}
        />
      )}
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-8">
              <Sparkles className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600"> Business</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Unlock your potential with cutting-edge strategies, expert insights, and proven methodologies 
              that drive real results for modern businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWebinarClick}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Join Our Exclusive Webinar
              </button>
              <button className="border-2 border-gray-300 hover:border-indigo-600 text-gray-700 hover:text-indigo-600 font-semibold py-4 px-8 rounded-xl transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive solutions that help businesses thrive in today's competitive landscape.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 hover:shadow-lg transition-shadow duration-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Growth Acceleration</h3>
              <p className="text-gray-600">
                Proven strategies and methodologies to accelerate your business growth and maximize ROI.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow duration-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Community</h3>
              <p className="text-gray-600">
                Connect with industry leaders and like-minded professionals in our exclusive community.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 hover:shadow-lg transition-shadow duration-200">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Instant Results</h3>
              <p className="text-gray-600">
                Implement actionable insights immediately and see measurable improvements in your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of successful entrepreneurs who have already transformed their businesses with our proven strategies.
          </p>
          <button
            onClick={handleWebinarClick}
            className="bg-white hover:bg-gray-100 text-indigo-600 font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Register for Free Webinar
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;

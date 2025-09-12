import React, { useState } from 'react';
import { Send, User, Mail, Phone, MessageSquare } from 'lucide-react';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  course: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    course: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        course: ''
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 relative overflow-hidden">
      {/* Interactive Background Elements */}
      <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-[#00AEFF]/5 to-[#034E72]/5 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 -right-6 w-16 h-16 bg-[#00AEFF]/10 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/4 left-1/4 w-6 h-6 bg-[#034E72]/20 rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-8 -right-4 w-10 h-10 bg-gradient-to-r from-[#00AEFF]/10 to-[#034E72]/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <h2 className="text-3xl font-bold text-[#034E72] mb-2">Send us a Message</h2>
      <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-semibold text-[#034E72] mb-2">
              First Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
                placeholder="Enter your first name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-semibold text-[#034E72] mb-2">
              Last Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
                placeholder="Enter your last name"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#034E72] mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
              placeholder="Enter your email address"
            />
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#034E72] mb-2">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
              placeholder="Enter your phone number"
            />
          </div>
        </div>

        <div>
          <label htmlFor="course" className="block text-sm font-semibold text-[#034E72] mb-2">
            Course of Interest
          </label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
          >
            <option value="">Select a course</option>
            <option value="marine-biology">Marine Biology</option>
            <option value="oceanography">Oceanography</option>
            <option value="marine-engineering">Marine Engineering</option>
            <option value="coastal-management">Coastal Management</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-[#034E72] mb-2">
            Subject *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all"
            placeholder="Enter the subject of your inquiry"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-[#034E72] mb-2">
            Message *
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-[#00AEFF] transition-all resize-none"
              placeholder="Enter your message here..."
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#00AEFF] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#0099DD] focus:ring-2 focus:ring-[#00AEFF] focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
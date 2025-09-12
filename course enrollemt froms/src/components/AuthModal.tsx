import React, { useState } from 'react';
import { X, Mail, Phone, Eye, EyeOff, ArrowRight, Check } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [step, setStep] = useState('signin'); // signin, signup, otp, mobile, google-mobile
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    mobile: '',
    otp: '',
    isGoogleAuth: false
  });
  const [otpTimer, setOtpTimer] = useState(30);
  const [isOtpSent, setIsOtpSent] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSendOtp = () => {
    setIsOtpSent(true);
    setStep('otp');
    // Start countdown timer
    let timer = 30;
    const interval = setInterval(() => {
      timer--;
      setOtpTimer(timer);
      if (timer === 0) {
        clearInterval(interval);
        setOtpTimer(30);
      }
    }, 1000);
  };

  const handleVerifyOtp = () => {
    // Verify OTP logic here
    if (formData.isGoogleAuth) {
      setStep('google-mobile');
    } else {
      setStep('mobile');
    }
  };

  const handleGoogleAuth = () => {
    // Simulate Google Auth
    handleInputChange('isGoogleAuth', true);
    handleInputChange('email', 'user@gmail.com');
    setStep('google-mobile');
  };

  const handleCompleteAuth = () => {
    const userData = {
      email: formData.email,
      mobile: formData.mobile,
      authMethod: formData.isGoogleAuth ? 'google' : 'email'
    };
    onLogin(userData);
  };

  const renderSignInStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
        <p className="text-gray-600 mt-2">Access your learning dashboard</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password *
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Enter Password"
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button className="text-gray-500 text-sm hover:text-blue-600">
            Forgot Password?
          </button>
          <button 
            onClick={() => setStep('otp')}
            className="text-blue-600 text-sm hover:text-blue-700 font-medium"
          >
            Use OTP instead
          </button>
        </div>

        <button 
          onClick={handleSendOtp}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Sign In
        </button>

        <div className="text-center">
          <span className="text-gray-600">Don't have an account? </span>
          <button 
            onClick={() => setStep('signup')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Create Now
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        <button 
          onClick={handleGoogleAuth}
          className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span className="text-gray-700">Continue with Google</span>
        </button>
      </div>
    </div>
  );

  const renderSignUpStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
        <p className="text-gray-600 mt-2">Join thousands of learners</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button 
          onClick={handleSendOtp}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Send OTP
        </button>

        <div className="text-center">
          <span className="text-gray-600">Already have an account? </span>
          <button 
            onClick={() => setStep('signin')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Sign In
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">or</span>
          </div>
        </div>

        <button 
          onClick={handleGoogleAuth}
          className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          <span className="text-gray-700">Continue with Google</span>
        </button>
      </div>
    </div>
  );

  const renderOtpStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Verify Email</h2>
        <p className="text-gray-600 mt-2">
          We sent a verification code to<br />
          <span className="font-medium text-gray-900">{formData.email}</span>
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Enter OTP *
          </label>
          <input
            type="text"
            value={formData.otp}
            onChange={(e) => handleInputChange('otp', e.target.value)}
            placeholder="Enter 6-digit OTP"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg tracking-widest"
            maxLength={6}
          />
        </div>

        <div className="text-center">
          <span className="text-gray-600">Didn't receive OTP? </span>
          {otpTimer > 0 ? (
            <span className="text-gray-500">Resend in {otpTimer}s</span>
          ) : (
            <button 
              onClick={handleSendOtp}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Resend OTP
            </button>
          )}
        </div>

        <button 
          onClick={handleVerifyOtp}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );

  const renderMobileStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Add Mobile Number</h2>
        <p className="text-gray-600 mt-2">Help us keep your account secure<br />(For reference only)</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number
          </label>
          <div className="flex">
            <span className="flex items-center px-3 py-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg text-gray-700">
              +91
            </span>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              placeholder="Enter mobile number"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={10}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            * This number is for reference and won't be used for verification
          </p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={handleCompleteAuth}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Complete Registration
          </button>
          
          <button 
            onClick={handleCompleteAuth}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Skip for Now
          </button>
        </div>
      </div>
    </div>
  );

  const renderGoogleMobileStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-6 h-6 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Almost Done!</h2>
        <p className="text-gray-600 mt-2">
          Welcome! Your Google account is verified.<br />
          Add a mobile number for reference.
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Check className="w-4 h-4 text-green-600" />
          <span className="text-sm text-green-800">Email verified via Google</span>
        </div>
        <p className="text-sm text-green-700 mt-1">{formData.email}</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number (Optional)
          </label>
          <div className="flex">
            <span className="flex items-center px-3 py-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg text-gray-700">
              +91
            </span>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              placeholder="Enter mobile number"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={10}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            * For reference only - no verification required
          </p>
        </div>

        <div className="space-y-3">
          <button 
            onClick={handleCompleteAuth}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <span>Complete & Access Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button 
            onClick={handleCompleteAuth}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Skip & Continue
          </button>
        </div>
      </div>
    </div>
  );

  const steps = {
    signin: renderSignInStep,
    signup: renderSignUpStep,
    otp: renderOtpStep,
    mobile: renderMobileStep,
    'google-mobile': renderGoogleMobileStep
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-teal-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">OA</span>
            </div>
            <span className="font-semibold text-gray-900">ocean academy</span>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {steps[step]()}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
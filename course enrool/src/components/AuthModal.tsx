import React, { useState } from 'react';
import { X, Chrome, Eye, EyeOff, User as UserIcon } from 'lucide-react';
import { User } from '../App';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onLogin: (user: User) => void;
  onModeChange: (mode: 'login' | 'register') => void;
}

export default function AuthModal({ mode, onClose, onLogin, onModeChange }: AuthModalProps) {
  const [useOtp, setUseOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    otp: ''
  });
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      const googleUser: User = {
        id: 'google_' + Date.now(),
        name: 'Jane Smith',
        email: 'jane.smith@gmail.com',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
        enrolledCourses: []
      };
      onLogin(googleUser);
      setLoading(false);
    }, 1500);
  };

  const handleEmailAuth = () => {
    setLoading(true);
    setTimeout(() => {
      const user: User = {
        id: Date.now().toString(),
        name: formData.name || 'User',
        email: formData.email,
        phone: formData.phone || undefined,
        enrolledCourses: []
      };
      onLogin(user);
      setLoading(false);
    }, 1000);
  };

  const handleSendOtp = () => {
    setLoading(true);
    setTimeout(() => {
      setIsOtpSent(true);
      setLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = () => {
    setLoading(true);
    setTimeout(() => {
      const user: User = {
        id: Date.now().toString(),
        name: formData.name || 'OTP User',
        email: formData.email,
        phone: formData.phone || undefined,
        enrolledCourses: []
      };
      onLogin(user);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative animate-in fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h2>
          <p className="text-gray-600">
            {mode === 'login' ? 'Welcome back to Ocean Academy' : 'Join Ocean Academy today'}
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            <Chrome className="w-5 h-5 text-red-500" />
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center">
            <hr className="flex-1" />
            <span className="px-4 text-gray-500 text-sm">or</span>
            <hr className="flex-1" />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="text-red-500">*</span> Full Name
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="text-red-500">*</span> Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter Email"
            />
          </div>

          {!useOtp ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <span className="text-red-500">*</span> Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {mode === 'login' && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Forgot Password?</span>
                  <button
                    onClick={() => setUseOtp(true)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Use OTP instead
                  </button>
                </div>
              )}
            </>
          ) : !isOtpSent ? (
            <div>
              <button
                onClick={handleSendOtp}
                disabled={loading || !formData.email}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>
              <button
                onClick={() => setUseOtp(false)}
                className="w-full text-blue-600 hover:text-blue-700 font-medium mt-2"
              >
                Back to Password
              </button>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                value={formData.otp}
                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg tracking-widest"
                placeholder="000000"
                maxLength={6}
              />
              <p className="text-sm text-gray-500 mt-2">
                OTP sent to {formData.email}
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number (Optional)
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter mobile number for updates"
            />
          </div>

          {!useOtp ? (
            <button
              onClick={handleEmailAuth}
              disabled={loading || !formData.email || !formData.password || (mode === 'register' && !formData.name)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {loading ? (mode === 'login' ? 'Signing In...' : 'Creating Account...') : (mode === 'login' ? 'Sign In' : 'Create Account')}
            </button>
          ) : isOtpSent ? (
            <>
              <button
                onClick={handleVerifyOtp}
                disabled={loading || formData.otp.length !== 6}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Verifying...' : `Verify & ${mode === 'login' ? 'Sign In' : 'Create Account'}`}
              </button>
              <button
                onClick={() => setIsOtpSent(false)}
                className="w-full text-blue-600 hover:text-blue-700 font-medium"
              >
                Resend OTP
              </button>
            </>
          ) : null}

          <div className="text-center pt-4">
            <span className="text-gray-600 text-sm">
              {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button
              onClick={() => onModeChange(mode === 'login' ? 'register' : 'login')}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              {mode === 'login' ? 'Create Now' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
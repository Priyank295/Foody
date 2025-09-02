import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { gsap } from 'gsap';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  UserIcon, 
  EnvelopeIcon, 
  LockClosedIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
    phone: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Animate elements on mount
    const tl = gsap.timeline();
    
    tl.fromTo('.auth-container', 
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
    )
    .fromTo('.auth-right', 
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4'
    )
    .fromTo('.auth-form', 
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4'
    )
    .fromTo('.food-decoration', 
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.8)', stagger: 0.1 }, '-=0.2'
    );
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Button loading animation
    gsap.to('.auth-button', { scale: 0.95, duration: 0.1 });

    const { confirmPassword, ...userData } = formData;
    const result = await register(userData);
    
    if (result.success) {
      gsap.to('.auth-form', { scale: 1.1, opacity: 0, duration: 0.3 });
      setTimeout(() => navigate('/'), 300);
    } else {
      setError(result.error);
      gsap.to('.auth-button', { scale: 1, duration: 0.1 });
      gsap.fromTo('.error-message', 
        { x: -10, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3 }
      );
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen auth-gradient relative overflow-hidden">
      {/* Floating Food Decorations */}
      <div className="food-decoration food-decoration-1 text-6xl">🥘</div>
      <div className="food-decoration food-decoration-2 text-5xl">🍛</div>
      <div className="food-decoration food-decoration-3 text-7xl">🍲</div>
      <div className="food-decoration food-decoration-4 text-4xl">🥙</div>
      <div className="absolute top-1/3 right-1/4 food-decoration text-3xl float-food">🍱</div>
      <div className="absolute bottom-1/4 left-1/3 food-decoration text-5xl rotate-float">🍝</div>

      <div className="flex min-h-screen w-full">
        {/* Left Side - Registration Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md auth-container">
            <div className="auth-form bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
              {/* Mobile Logo */}
              <div className="lg:hidden text-center mb-8">
                <h1 className="text-4xl font-bold gradient-text mb-2">Foody</h1>
                <div className="text-4xl mb-4">🍽️</div>
                <h2 className="text-2xl font-bold text-gray-800">Join Foody!</h2>
              </div>

              <div className="hidden lg:block text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
                <p className="text-gray-600">Join Foody and start ordering!</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="error-message bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-red-400 mr-3">⚠️</div>
                      <p className="text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                {/* Username Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      className="auth-input w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Choose a username"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="auth-input w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockClosedIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="auth-input w-full pl-10 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Create a password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LockClosedIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="auth-input w-full pl-10 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showConfirmPassword ? (
                        <EyeSlashIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <EyeIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <PhoneIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="auth-input w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Address Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Address
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                      <MapPinIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <textarea
                      name="address"
                      rows={2}
                      value={formData.address}
                      onChange={handleChange}
                      className="auth-input w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white resize-none"
                      placeholder="Enter your delivery address"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="auth-button w-full py-3 px-6 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg hover:shadow-xl transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Creating Account...
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-6 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Already have an account?</span>
                </div>
              </div>

              {/* Login Link */}
              <Link
                to="/login"
                className="auth-button w-full py-3 px-6 rounded-xl border-2 border-purple-500 text-purple-500 font-semibold hover:bg-purple-50 transform transition-all duration-300 text-center block"
              >
                Sign In Instead
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Welcome Message */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 auth-right">
          <div className="text-center text-white">
            <div className="mb-8">
              <h1 className="text-6xl font-bold mb-4 gradient-text">
                Foody
              </h1>
              <div className="text-8xl mb-6 animate-bounce-subtle">🍽️</div>
            </div>
            <h2 className="text-4xl font-bold mb-6">Join Our Food Family!</h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Discover amazing restaurants, order your favorite dishes, and enjoy 
              fast delivery right to your doorstep. Your culinary adventure starts here!
            </p>
            <div className="flex justify-center space-x-4 text-5xl">
              <span className="animate-float">🥘</span>
              <span className="animate-bounce-subtle" style={{animationDelay: '0.5s'}}>🍛</span>
              <span className="animate-float" style={{animationDelay: '1s'}}>🍲</span>
            </div>
            <div className="mt-8 space-y-3 text-white/70">
              <div className="flex items-center justify-center">
                <span className="mr-3 text-2xl">✨</span>
                <span>Thousands of restaurants</span>
              </div>
              <div className="flex items-center justify-center">
                <span className="mr-3 text-2xl">🚀</span>
                <span>Fast delivery</span>
              </div>
              <div className="flex items-center justify-center">
                <span className="mr-3 text-2xl">🎯</span>
                <span>Best prices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

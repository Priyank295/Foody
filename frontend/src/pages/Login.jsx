import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { gsap } from 'gsap';
import { EyeIcon, EyeSlashIcon, UserIcon, LockClosedIcon } from '@heroicons/react/24/outline';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, isAuthenticated } = useAuth();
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
    .fromTo('.auth-left', 
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4'
    )
    .fromTo('.auth-form', 
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4'
    )
    .fromTo('.food-decoration', 
      { scale: 0, rotation: 180 },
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

    // Button loading animation
    gsap.to('.auth-button', { scale: 0.95, duration: 0.1 });

    const result = await login(formData.email, formData.password);
    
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
    <div className="min-h-screen auth-gradient-food relative overflow-hidden">
      {/* Floating Food Decorations */}
      <div className="food-decoration food-decoration-1 text-6xl">🍕</div>
      <div className="food-decoration food-decoration-2 text-5xl">🍔</div>
      <div className="food-decoration food-decoration-3 text-7xl">🍜</div>
      <div className="food-decoration food-decoration-4 text-4xl">🌮</div>
      <div className="absolute top-1/4 left-1/4 food-decoration text-3xl float-food">🥗</div>
      <div className="absolute bottom-1/3 right-1/3 food-decoration text-5xl rotate-float">🍰</div>

      <div className="flex min-h-screen w-full">
        {/* Left Side - Welcome Message */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 auth-left">
          <div className="text-center text-white">
            <div className="mb-8">
              <h1 className="text-6xl font-bold mb-4 gradient-text">
                Foody
              </h1>
              <div className="text-8xl mb-6 animate-bounce-subtle">🍽️</div>
            </div>
            <h2 className="text-4xl font-bold mb-6">Welcome Back!</h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Ready to satisfy your cravings? Sign in to explore amazing restaurants 
              and delicious dishes in your area.
            </p>
            <div className="flex justify-center space-x-4 text-5xl">
              <span className="animate-float">🍕</span>
              <span className="animate-bounce-subtle" style={{animationDelay: '0.5s'}}>🍔</span>
              <span className="animate-float" style={{animationDelay: '1s'}}>🍜</span>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md auth-container">
            <div className="auth-form bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
              {/* Mobile Logo */}
              <div className="lg:hidden text-center mb-8">
                <h1 className="text-4xl font-bold gradient-text mb-2">Foody</h1>
                <div className="text-4xl mb-4">🍽️</div>
                <h2 className="text-2xl font-bold text-gray-800">Welcome Back!</h2>
              </div>

              <div className="hidden lg:block text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h2>
                <p className="text-gray-600">Welcome back to Foody</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="error-message bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
                    <div className="flex items-center">
                      <div className="text-red-400 mr-3">⚠️</div>
                      <p className="text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="auth-input w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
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
                      className="auth-input w-full pl-10 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-all duration-300 bg-gray-50 focus:bg-white"
                      placeholder="Enter your password"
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="auth-button w-full py-3 px-6 rounded-xl text-white font-semibold gradient-orange shadow-lg hover:shadow-xl transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-8 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Don't have an account?</span>
                </div>
              </div>

              {/* Register Link */}
              <Link
                to="/register"
                className="auth-button w-full py-3 px-6 rounded-xl border-2 border-orange-500 text-orange-500 font-semibold hover:bg-orange-50 transform transition-all duration-300 text-center block"
              >
                Create New Account
              </Link>

              {/* Demo Credentials */}
              <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <p className="text-sm font-semibold text-gray-700 text-center mb-3">🎯 Demo Credentials</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                    <span className="font-medium text-purple-600">👑 Admin:</span>
                    <span className="text-gray-600">admin@foody.com / admin123</span>
                  </div>
                  {/* <div className="flex justify-between items-center p-2 bg-white rounded-lg shadow-sm">
                    <span className="font-medium text-green-600">👤 User:</span>
                    <span className="text-gray-600">user@foody.com / user123</span>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MagnifyingGlassIcon, StarIcon, ClockIcon } from '@heroicons/react/24/outline';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    // Animate elements on scroll
    gsap.fromTo('.hero-section', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    );

    gsap.fromTo('.search-section', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power2.out' }
    );

    // Animate restaurant cards
    gsap.fromTo('.restaurant-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.restaurants-grid',
          start: 'top 80%',
        }
      }
    );
  }, [restaurants]);

  useEffect(() => {
    const filtered = restaurants.filter(restaurant =>
      restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  }, [searchTerm, restaurants]);

  const fetchRestaurants = async () => {
    try {
      const response = await axios.get('/restaurants');
      setRestaurants(response.data);
      setFilteredRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
            {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="hero-content">
              <h1 className="hero-title text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="cursive-accent text-yellow-300 block text-4xl lg:text-5xl mb-2">Delicious Food</span>
                <span className="block">Delivered Fast</span>
              </h1>
              <p className="font-body text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed font-light">
                Craving something delicious? Order from your favorite restaurants and get it delivered hot and fresh to your doorstep in minutes!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/restaurants"
                  className="font-body bg-white text-orange-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg"
                >
                  🍽️ Browse Restaurants
                </Link>
                <button
                  onClick={() => document.getElementById('featured').scrollIntoView({ behavior: 'smooth' })}
                  className="font-body border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-orange-600 transition-all transform hover:scale-105 font-semibold text-lg"
                >
                  🔥 See Featured Dishes
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm opacity-80">Restaurants</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-sm opacity-80">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">30 min</div>
                  <div className="text-sm opacity-80">Avg Delivery</div>
                </div>
              </div>
            </div>

            {/* Right side - Food illustrations */}
            <div className="hero-image relative">
              <div className="relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-6xl mb-2 animate-bounce" style={{animationDelay: '0s'}}>🍕</div>
                      <p className="text-sm">Pizza</p>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl mb-2 animate-bounce" style={{animationDelay: '0.5s'}}>🍔</div>
                      <p className="text-sm">Burgers</p>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl mb-2 animate-bounce" style={{animationDelay: '1s'}}>🍜</div>
                      <p className="text-sm">Noodles</p>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl mb-2 animate-bounce" style={{animationDelay: '1.5s'}}>🍣</div>
                      <p className="text-sm">Sushi</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating food items */}
              <div className="absolute -top-4 -left-4 text-4xl animate-pulse">🍟</div>
              <div className="absolute -top-2 -right-8 text-3xl animate-pulse" style={{animationDelay: '1s'}}>🥤</div>
              <div className="absolute -bottom-4 -left-8 text-3xl animate-pulse" style={{animationDelay: '2s'}}>🌮</div>
              <div className="absolute -bottom-2 -right-4 text-4xl animate-pulse" style={{animationDelay: '0.5s'}}>🍰</div>
            </div>
          </div>
        </div>
        
        {/* Floating shapes */}
        <div className="absolute top-20 left-20 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-32 w-16 h-16 bg-pink-400 rounded-full opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-blue-400 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="search-section flex justify-center">
            <div className="relative max-w-md w-full">
              <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search restaurants or cuisine..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cuisines Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-4xl font-bold text-gray-900 mb-4">
              <span className="cursive-accent text-orange-600">Popular</span> Cuisines
            </h2>
            <p className="font-body text-xl text-gray-600 font-light">
              Explore delicious food from around the world
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { emoji: '🍕', name: 'Italian', color: 'from-red-400 to-red-600' },
              { emoji: '🍔', name: 'American', color: 'from-yellow-400 to-orange-500' },
              { emoji: '🍜', name: 'Asian', color: 'from-green-400 to-blue-500' },
              { emoji: '🌮', name: 'Mexican', color: 'from-yellow-500 to-red-500' },
              { emoji: '🍛', name: 'Indian', color: 'from-orange-400 to-pink-500' },
              { emoji: '🍣', name: 'Japanese', color: 'from-blue-400 to-purple-500' },
              { emoji: '🥗', name: 'Healthy', color: 'from-green-400 to-green-600' },
              { emoji: '🍰', name: 'Desserts', color: 'from-pink-400 to-purple-500' },
              { emoji: '☕', name: 'Coffee', color: 'from-yellow-600 to-yellow-800' },
              { emoji: '🥘', name: 'Middle Eastern', color: 'from-orange-500 to-red-600' },
              { emoji: '🍖', name: 'BBQ', color: 'from-red-500 to-red-700' },
              { emoji: '🧀', name: 'European', color: 'from-blue-400 to-indigo-500' }
            ].map((cuisine, index) => (
              <div 
                key={cuisine.name}
                className="cuisine-card group cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => navigate(`/restaurants?cuisine=${cuisine.name}`)}
              >
                <div className={`bg-gradient-to-br ${cuisine.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center text-white`}>
                  <div className="text-4xl mb-3 food-item group-hover:animate-bounce-subtle">
                    {cuisine.emoji}
                  </div>
                  <h3 className="font-semibold text-sm">{cuisine.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍽️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Food</h3>
              <p className="text-gray-600">All our partner restaurants serve fresh, quality food</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💳</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Payment</h3>
              <p className="text-gray-600">Multiple payment options for your convenience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="py-16 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="cursive-accent text-orange-600">Popular</span> Restaurants
            </h2>
            <p className="font-body text-xl text-gray-600 font-light">
              Choose from our wide variety of restaurants
            </p>
          </div>

          {filteredRestaurants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No restaurants found matching your search.</p>
            </div>
          ) : (
            <div className="restaurants-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredRestaurants.map((restaurant) => (
                <Link
                  key={restaurant._id}
                  to={`/restaurant/${restaurant._id}`}
                  className="restaurant-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={restaurant.image || '/api/placeholder/400/300'}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                      {restaurant.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">
                          {restaurant.rating || 'New'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ClockIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {restaurant.openTime} - {restaurant.closeTime}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                        {restaurant.cuisine}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title text-3xl md:text-4xl font-bold mb-4">
            <span className="cursive-accent">Ready to</span> Order?
          </h2>
          <p className="font-body text-xl mb-8 opacity-90 font-light">
            Join thousands of satisfied customers who trust Foody for their meals
          </p>
          <Link
            to="/register"
            className="font-body bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

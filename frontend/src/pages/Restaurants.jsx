import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { MagnifyingGlassIcon, StarIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (!loading && restaurants.length > 0) {
      gsap.fromTo('.restaurant-card',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
      );
    }
  }, [loading, restaurants]);

  const fetchRestaurants = async () => {
    try {
      console.log('Fetching restaurants from /api/restaurants');
      const response = await fetch('/api/restaurants');
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Fetched restaurants:', data);
      setRestaurants(data);
      setError(null);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = !cuisineFilter || restaurant.cuisine === cuisineFilter;
    return matchesSearch && matchesCuisine;
  });

  const uniqueCuisines = [...new Set(restaurants.map(r => r.cuisine))];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={fetchRestaurants}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="hero-title text-4xl md:text-6xl font-bold mb-4">
              <span className="cursive-accent block text-3xl md:text-4xl mb-2">Discover</span>
              Amazing Restaurants
            </h1>
            <p className="font-body text-xl mb-8 opacity-90 font-light">
              Find the perfect meal from our curated selection of restaurants
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white shadow-md py-6 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search restaurants or cuisines..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Cuisine Filter */}
            <select
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={cuisineFilter}
              onChange={(e) => setCuisineFilter(e.target.value)}
            >
              <option value="">All Cuisines</option>
              {uniqueCuisines.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Restaurants Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8">
          <h2 className="section-title text-3xl font-bold text-gray-900 mb-2">
            <span className="cursive-accent text-orange-600">{filteredRestaurants.length}</span> Restaurants Found
          </h2>
          <p className="font-body text-gray-600 font-light">
            Choose from the best restaurants in your area
          </p>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No restaurants found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
            {filteredRestaurants.map((restaurant, index) => (
              <Link 
                key={restaurant._id}
                to={`/restaurant/${restaurant._id}`}
                className="restaurant-card group"
              >
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 h-full flex flex-col">
                  {/* Restaurant Image */}
                  <div className="relative h-48 bg-gradient-to-br from-orange-400 to-red-500 overflow-hidden">
                    {restaurant.image ? (
                      <img 
                        src={restaurant.image} 
                        alt={restaurant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white text-6xl">
                        🍽️
                      </div>
                    )}
                    
                    {/* Cuisine Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {restaurant.cuisine}
                      </span>
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="bg-green-500 text-white px-2 py-1 rounded-lg flex items-center text-sm font-medium">
                        <StarIcon className="h-4 w-4 mr-1" />
                        {restaurant.rating || '4.5'}
                      </div>
                    </div>
                  </div>

                  {/* Restaurant Info */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {restaurant.name}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2 flex-1">
                      {restaurant.description || 'Delicious food awaits you at this amazing restaurant.'}
                    </p>

                    <div className="space-y-2 mb-4">
                      {/* Location */}
                      <div className="flex items-center text-gray-500 text-sm">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        <span className="truncate">{restaurant.address || 'Location available'}</span>
                      </div>

                      {/* Delivery Time */}
                      <div className="flex items-center text-gray-500 text-sm">
                        <ClockIcon className="h-4 w-4 mr-2" />
                        {restaurant.deliveryTime || '30-45'} mins
                      </div>
                    </div>

                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="bg-gray-900 text-white py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Can't find your favorite restaurant?
          </h2>
          <p className="text-gray-300 mb-8">
            Contact us to suggest new restaurants to add to our platform
          </p>
          <button className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors">
            Suggest Restaurant
          </button>
        </div>
      </div>
    </div>
  );
};

export default Restaurants;

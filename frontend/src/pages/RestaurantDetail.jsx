import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { gsap } from 'gsap';
import { 
  StarIcon, 
  ClockIcon, 
  MapPinIcon, 
  PhoneIcon,
  PlusIcon,
  MinusIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems, getRestaurantId } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [restaurant, setRestaurant] = useState(null);
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetchRestaurantDetails();
    fetchDishes();
  }, [id]);

  useEffect(() => {
    if (restaurant) {
      // Animate elements
      gsap.fromTo('.restaurant-header', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      );

      gsap.fromTo('.dish-card',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.3
        }
      );
    }
  }, [restaurant, dishes]);

  const fetchRestaurantDetails = async () => {
    try {
      const response = await axios.get(`/restaurants/${id}`);
      setRestaurant(response.data);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
      navigate('/');
    }
  };

  const fetchDishes = async () => {
    try {
      const response = await axios.get(`/dishes/restaurant/${id}`);
      setDishes(response.data);
    } catch (error) {
      console.error('Error fetching dishes:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', ...new Set(dishes.map(dish => dish.category))];
  const filteredDishes = selectedCategory === 'all' 
    ? dishes 
    : dishes.filter(dish => dish.category === selectedCategory);

  const handleQuantityChange = (dishId, change) => {
    setQuantities(prev => ({
      ...prev,
      [dishId]: Math.max(0, (prev[dishId] || 0) + change)
    }));
  };

  const handleAddToCart = (dish) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Check if cart has items from different restaurant
    const cartRestaurantId = getRestaurantId();
    if (cartRestaurantId && cartRestaurantId !== restaurant._id) {
      if (!window.confirm('Your cart contains items from another restaurant. Adding this item will clear your current cart. Continue?')) {
        return;
      }
    }

    const quantity = quantities[dish._id] || 1;
    addToCart(dish, quantity);
    setQuantities(prev => ({ ...prev, [dish._id]: 0 }));
    
    // Show success animation
    gsap.to('.cart-success', {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });
    
    setTimeout(() => {
      gsap.to('.cart-success', {
        opacity: 0,
        scale: 0,
        duration: 0.3
      });
    }, 1500);
  };

  const getItemInCart = (dishId) => {
    return cartItems.find(item => item.dish._id === dishId);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">Restaurant not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cart Success Notification */}
      <div className="cart-success fixed top-20 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg opacity-0 scale-0 z-50">
        Added to cart!
      </div>

      {/* Restaurant Header */}
      <div className="restaurant-header bg-white shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <img
                src={restaurant.image || '/api/placeholder/400/300'}
                alt={restaurant.name}
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
            
            <div className="lg:col-span-2 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
                <p className="text-lg text-gray-600 mt-2">{restaurant.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                  <span>{restaurant.rating || 'New'}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>{restaurant.openTime} - {restaurant.closeTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPinIcon className="h-4 w-4" />
                  <span>{restaurant.address}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <PhoneIcon className="h-4 w-4" />
                  <span>{restaurant.phone}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  {restaurant.cuisine}
                </span>
                {restaurant.isActive && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    Open Now
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Menu</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Dishes Grid */}
        {filteredDishes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No dishes available in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDishes.map((dish) => {
              const itemInCart = getItemInCart(dish._id);
              const quantity = quantities[dish._id] || 1;
              
              return (
                <div key={dish._id} className="dish-card bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={dish.image || '/api/placeholder/300/200'}
                      alt={dish.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{dish.name}</h3>
                      {dish.isVegetarian && (
                        <span className="text-green-600 text-sm">🌱</span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {dish.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xl font-bold text-orange-600">
                        ₹{dish.price}
                      </span>
                      <span className="text-sm text-gray-500">
                        {dish.preparationTime} mins
                      </span>
                    </div>
                    
                    {dish.isAvailable ? (
                      <div className="space-y-3">
                        {/* Quantity Selector */}
                        <div className="flex items-center justify-center space-x-3">
                          <button
                            onClick={() => handleQuantityChange(dish._id, -1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                            disabled={quantity <= 1}
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="text-lg font-medium w-8 text-center">{quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(dish._id, 1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        
                        {/* Add to Cart Button */}
                        <button
                          onClick={() => handleAddToCart(dish)}
                          className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2"
                        >
                          <ShoppingCartIcon className="h-4 w-4" />
                          <span>
                            Add to Cart - ₹{(dish.price * quantity).toFixed(2)}
                          </span>
                        </button>
                        
                        {/* Show if item is in cart */}
                        {itemInCart && (
                          <p className="text-sm text-green-600 text-center">
                            {itemInCart.quantity} in cart
                          </p>
                        )}
                      </div>
                    ) : (
                      <button
                        disabled
                        className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-lg cursor-not-allowed"
                      >
                        Currently Unavailable
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;

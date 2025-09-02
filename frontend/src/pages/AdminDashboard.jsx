import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { gsap } from 'gsap';
import AdminRestaurants from '../components/admin/AdminRestaurants';
import AdminDishes from '../components/admin/AdminDishes';
import AdminOrders from '../components/admin/AdminOrders';
import AdminStats from '../components/admin/AdminStats';
import { 
  HomeIcon, 
  BuildingStorefrontIcon, 
  CakeIcon, 
  ClipboardDocumentListIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    // Set active tab based on current route
    const path = location.pathname.split('/').pop();
    setActiveTab(path === 'admin' ? 'stats' : path);
  }, [location]);

  useEffect(() => {
    // Animate dashboard on mount
    gsap.fromTo('.admin-dashboard', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
  }, []);

  const navItems = [
    { id: 'stats', label: 'Dashboard', icon: ChartBarIcon, path: '/admin' },
    { id: 'restaurants', label: 'Restaurants', icon: BuildingStorefrontIcon, path: '/admin/restaurants' },
    { id: 'dishes', label: 'Dishes', icon: CakeIcon, path: '/admin/dishes' },
    { id: 'orders', label: 'Orders', icon: ClipboardDocumentListIcon, path: '/admin/orders' }
  ];

  return (
    <div className="admin-dashboard min-h-screen bg-gray-50 w-full">
      <div className="flex w-full">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen flex-shrink-0">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
            <p className="text-gray-600 text-sm">Manage your food delivery platform</p>
          </div>
          
          <nav className="mt-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 border-r-2 border-orange-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-orange-600'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-8 w-full overflow-x-auto">
          <Routes>
            <Route path="/" element={<AdminStats />} />
            <Route path="/restaurants" element={<AdminRestaurants />} />
            <Route path="/dishes" element={<AdminDishes />} />
            <Route path="/orders" element={<AdminOrders />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

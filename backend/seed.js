import mongoose from 'mongoose';
import User from './models/User.js';
import Restaurant from './models/Restaurant.js';
import Dish from './models/Dish.js';

// Connect to MongoDB
await mongoose.connect('mongodb://localhost:27017/foody');

async function seedData() {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Restaurant.deleteMany({});
        await Dish.deleteMany({});

        console.log('Cleared existing data...');

        // Create admin user
        const admin = new User({
            username: 'admin',
            email: 'admin@foody.com',
            password: 'admin123',
            role: 'admin'
        });
        await admin.save();
        console.log('Created admin user (email: admin@foody.com, password: admin123)');

        // Create test user
        const user = new User({
            username: 'testuser',
            email: 'user@test.com',
            password: 'user123',
            role: 'user',
            address: '123 Test Street, Test City',
            phone: '+1234567890'
        });
        await user.save();
        console.log('Created test user (email: user@test.com, password: user123)');

        // Create restaurants
        const restaurant1 = new Restaurant({
            name: 'Pizza Palace',
            description: 'Authentic Italian pizzas made with fresh ingredients',
            address: '123 Main Street, Downtown',
            phone: '+1234567890',
            email: 'info@pizzapalace.com',
            cuisine: 'Italian',
            rating: 4.5,
            openTime: '10:00',
            closeTime: '22:00'
        });
        await restaurant1.save();

        const restaurant2 = new Restaurant({
            name: 'Burger Hub',
            description: 'Gourmet burgers and crispy fries',
            address: '456 Food Avenue, Central District',
            phone: '+1234567891',
            email: 'contact@burgerhub.com',
            cuisine: 'American',
            rating: 4.2,
            openTime: '11:00',
            closeTime: '23:00'
        });
        await restaurant2.save();

        const restaurant3 = new Restaurant({
            name: 'Sushi Master',
            description: 'Fresh sushi and Japanese cuisine',
            address: '789 Ocean View, Seaside',
            phone: '+1234567892',
            email: 'hello@sushimaster.com',
            cuisine: 'Japanese',
            rating: 4.8,
            openTime: '12:00',
            closeTime: '21:00'
        });
        await restaurant3.save();

        console.log('Created restaurants...');

        // Create dishes for Pizza Palace
        const pizzaDishes = [
            {
                name: 'Margherita Pizza',
                description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
                price: 12.99,
                category: 'main-course',
                restaurant: restaurant1._id,
                isVegetarian: true,
                preparationTime: 15,
                ingredients: ['Tomato sauce', 'Mozzarella', 'Fresh basil', 'Olive oil']
            },
            {
                name: 'Pepperoni Pizza',
                description: 'Traditional pepperoni pizza with cheese',
                price: 15.99,
                category: 'main-course',
                restaurant: restaurant1._id,
                preparationTime: 18,
                ingredients: ['Tomato sauce', 'Mozzarella', 'Pepperoni']
            },
            {
                name: 'Caesar Salad',
                description: 'Fresh romaine lettuce with caesar dressing',
                price: 8.99,
                category: 'appetizer',
                restaurant: restaurant1._id,
                isVegetarian: true,
                preparationTime: 5,
                ingredients: ['Romaine lettuce', 'Caesar dressing', 'Croutons', 'Parmesan']
            },
            {
                name: 'Tiramisu',
                description: 'Classic Italian dessert',
                price: 6.99,
                category: 'dessert',
                restaurant: restaurant1._id,
                isVegetarian: true,
                preparationTime: 2,
                ingredients: ['Mascarpone', 'Coffee', 'Ladyfingers', 'Cocoa']
            }
        ];

        // Create dishes for Burger Hub
        const burgerDishes = [
            {
                name: 'Classic Cheeseburger',
                description: 'Beef patty with cheese, lettuce, tomato, and onion',
                price: 11.99,
                category: 'main-course',
                restaurant: restaurant2._id,
                preparationTime: 12,
                ingredients: ['Beef patty', 'Cheese', 'Lettuce', 'Tomato', 'Onion', 'Bun']
            },
            {
                name: 'Chicken Burger',
                description: 'Grilled chicken breast with mayo and vegetables',
                price: 10.99,
                category: 'main-course',
                restaurant: restaurant2._id,
                preparationTime: 14,
                ingredients: ['Chicken breast', 'Mayo', 'Lettuce', 'Tomato', 'Bun']
            },
            {
                name: 'French Fries',
                description: 'Crispy golden french fries',
                price: 4.99,
                category: 'snack',
                restaurant: restaurant2._id,
                isVegetarian: true,
                preparationTime: 8,
                ingredients: ['Potatoes', 'Salt']
            },
            {
                name: 'Chocolate Milkshake',
                description: 'Rich chocolate milkshake with whipped cream',
                price: 5.99,
                category: 'beverage',
                restaurant: restaurant2._id,
                isVegetarian: true,
                preparationTime: 3,
                ingredients: ['Milk', 'Chocolate syrup', 'Ice cream', 'Whipped cream']
            }
        ];

        // Create dishes for Sushi Master
        const sushiDishes = [
            {
                name: 'Salmon Sashimi',
                description: 'Fresh salmon sashimi (6 pieces)',
                price: 16.99,
                category: 'main-course',
                restaurant: restaurant3._id,
                preparationTime: 5,
                ingredients: ['Fresh salmon']
            },
            {
                name: 'California Roll',
                description: 'Crab, avocado, and cucumber roll',
                price: 8.99,
                category: 'main-course',
                restaurant: restaurant3._id,
                preparationTime: 8,
                ingredients: ['Crab meat', 'Avocado', 'Cucumber', 'Nori', 'Sushi rice']
            },
            {
                name: 'Miso Soup',
                description: 'Traditional Japanese soup',
                price: 3.99,
                category: 'appetizer',
                restaurant: restaurant3._id,
                isVegetarian: true,
                preparationTime: 5,
                ingredients: ['Miso paste', 'Tofu', 'Seaweed', 'Green onion']
            },
            {
                name: 'Green Tea',
                description: 'Traditional Japanese green tea',
                price: 2.99,
                category: 'beverage',
                restaurant: restaurant3._id,
                isVegetarian: true,
                preparationTime: 3,
                ingredients: ['Green tea leaves']
            }
        ];

        // Save all dishes
        await Dish.insertMany([...pizzaDishes, ...burgerDishes, ...sushiDishes]);
        console.log('Created dishes for all restaurants...');

        console.log('\n🎉 Seed data created successfully!');
        console.log('\nLogin credentials:');
        console.log('👤 Admin: admin@foody.com / admin123');
        console.log('👤 User: user@test.com / user123');
        console.log('\n🌐 Frontend: http://localhost:5173');
        console.log('🔧 Backend: http://localhost:5001');

    } catch (error) {
        console.error('Error seeding data:', error);
    } finally {
        await mongoose.connection.close();
    }
}

seedData();

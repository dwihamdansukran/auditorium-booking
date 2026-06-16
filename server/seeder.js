import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import Category from './models/Category.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    // Clear existing admins and categories (optional, but good for reset)
    await Admin.deleteMany();
    await Category.deleteMany();

    // Create default admin
    const defaultAdmin = {
      name: 'Super Admin',
      email: 'admin@usk.ac.id',
      password: 'password123'
    };
    await Admin.create(defaultAdmin);
    
    // Create default categories
    const categories = [
      { name: 'Lingkup FMIPA', price: 500000 },
      { name: 'Dalam USK', price: 1500000 },
      { name: 'Luar USK', price: 3000000 },
    ];
    await Category.insertMany(categories);
    
    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with seeder: ${error.message}`);
    process.exit(1);
  }
};

seedData();

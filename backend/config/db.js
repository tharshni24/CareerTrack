import dns from 'node:dns';
import mongoose from 'mongoose';

// Use public DNS servers so the mongodb+srv address can be looked up
dns.setServers(['8.8.8.8', '1.1.1.1']);

export default async function connectDB() {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${connection.connection.name}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
}
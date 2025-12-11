import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGO_URI;
console.log('MONGO_URI present:', !!uri);
console.log('Attempting to connect to MongoDB...');

try {
  // set short timeouts for quick feedback
  await mongoose.connect(uri, { connectTimeoutMS: 10000, serverSelectionTimeoutMS: 10000 });
  console.log('Connected to MongoDB successfully');
  await mongoose.disconnect();
  process.exit(0);
} catch (err) {
  console.error('Connection failed:');
  console.error(err);
  process.exit(1);
}

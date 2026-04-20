import mongoose from 'mongoose';

const MAX_RETRIES = 5;
const RETRY_INTERVAL_MS = 5000;

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI!;
  let attempts = 0;

  while (attempts < MAX_RETRIES) {
    try {
      await mongoose.connect(uri);
      console.log('MongoDB connected');
      break;
    } catch (err) {
      attempts++;
      console.error(`MongoDB connection attempt ${attempts} failed:`, err);
      if (attempts >= MAX_RETRIES) {
        console.error('Max MongoDB connection attempts reached. Exiting.');
        process.exit(1);
      }
      await new Promise((res) => setTimeout(res, RETRY_INTERVAL_MS));
    }
  }

  mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'));
  mongoose.connection.on('error', (err) => console.error('MongoDB error:', err));

  const gracefulShutdown = async (signal: string) => {
    console.log(`${signal} received. Closing MongoDB connection...`);
    await mongoose.connection.close();
    process.exit(0);
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

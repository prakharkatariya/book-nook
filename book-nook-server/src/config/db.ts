import mongoose, { Connection } from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI: string = process.env.MONGODB_URI || 'mongodb://localhost:27017/productsdb';
    
    const conn: Connection = mongoose.connection;
    
    await mongoose.connect(mongoURI, {
      // No need for useNewUrlParser and useUnifiedTopology in newer versions
    });
    
    console.log(`✅ MongoDB Connected: ${conn.host}`);
    
    // Connection event handlers
    mongoose.connection.on('connected', (): void => {
      console.log('🔗 Mongoose connected to MongoDB');
    });
    
    mongoose.connection.on('error', (err: Error): void => {
      console.error('❌ MongoDB connection error:', err.message);
    });
    
    mongoose.connection.on('disconnected', (): void => {
      console.log('🔌 Mongoose disconnected');
    });
    
    // Graceful shutdown
    process.on('SIGINT', async (): Promise<void> => {
      await mongoose.connection.close();
      console.log('🛑 MongoDB connection closed through app termination');
      process.exit(0);
    });
    
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('❌ Database connection failed:', error.message);
    } else {
      console.error('❌ Database connection failed:', error);
    }
    process.exit(1);
  }
};

export default connectDB;

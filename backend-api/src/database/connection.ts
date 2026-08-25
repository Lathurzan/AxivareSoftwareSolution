import mongoose from 'mongoose';
import { env } from '../config/env.config';
import { logger } from '../logs/logger';

class DatabaseConnection {
  private static instance: DatabaseConnection;
  private isConnected = false;

  private constructor() {}

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info('MongoDB connection already established.');
      return;
    }

    const options: mongoose.ConnectOptions = {
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      autoIndex: env.NODE_ENV !== 'production',
    };

    let retries = 5;
    while (retries > 0) {
      try {
        await mongoose.connect(env.MONGODB_URI, options);
        this.isConnected = true;
        logger.info('✅ Successfully connected to MongoDB database.');

        mongoose.connection.on('error', (err) => {
          logger.error({ err }, 'MongoDB connection error');
          this.isConnected = false;
        });

        mongoose.connection.on('disconnected', () => {
          logger.warn('MongoDB disconnected. Attempting auto reconnect...');
          this.isConnected = false;
        });

        mongoose.connection.on('reconnected', () => {
          logger.info('MongoDB reconnected.');
          this.isConnected = true;
        });

        break;
      } catch (error) {
        retries -= 1;
        logger.error({ error, retriesLeft: retries }, 'Failed to connect to MongoDB. Retrying in 3 seconds...');
        if (retries === 0) {
          throw new Error('Could not connect to MongoDB database after multiple retries.');
        }
        await new Promise((res) => setTimeout(res, 3000));
      }
    }
  }

  public async disconnect(): Promise<void> {
    if (this.isConnected) {
      await mongoose.disconnect();
      this.isConnected = false;
      logger.info('MongoDB connection gracefully closed.');
    }
  }

  public isHealthy(): boolean {
    return mongoose.connection.readyState === 1;
  }
}

export const dbConnection = DatabaseConnection.getInstance();

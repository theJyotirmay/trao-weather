import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // Log connection attempt (without exposing password)
        const mongoUri = process.env.MONGO_URI || '';
        if (!mongoUri) {
            throw new Error('MONGO_URI environment variable is not defined');
        }

        console.log('🔄 Attempting to connect to MongoDB...');
        console.log('📍 Connection string format:', mongoUri.replace(/\/\/.*@/, '//***:***@'));

        const conn = await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 10000, // Increase timeout to 10 seconds
            socketTimeoutMS: 45000,
        });

        console.log(`✅ MongoDB Connected Successfully!`);
        console.log(`📊 Database: ${conn.connection.db?.databaseName || 'N/A'}`);
        console.log(`🌐 Host: ${conn.connection.host}`);
    } catch (error) {
        console.error('❌ MongoDB Connection Error:');
        console.error(`Error Type: ${(error as any).name}`);
        console.error(`Error Message: ${(error as Error).message}`);

        if ((error as any).code) {
            console.error(`Error Code: ${(error as any).code}`);
        }

        // Provide helpful hints based on error type
        if ((error as Error).message.includes('bad auth')) {
            console.error('💡 Hint: Check your MongoDB username and password');
        } else if ((error as Error).message.includes('ENOTFOUND')) {
            console.error('💡 Hint: Check your MongoDB cluster URL');
        } else if ((error as Error).message.includes('timed out')) {
            console.error('💡 Hint: Check MongoDB Atlas Network Access (IP Whitelist)');
        }

        process.exit(1);
    }
};

export default connectDB;

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env'), override: true });

async function testConnection() {
    try {
        console.log('🔌 Testing MongoDB connection...');
        console.log('📍 URI:', process.env.MONGODB_URI.replace(/:[^:@]+@/, ':****@'));

        await mongoose.connect(process.env.MONGODB_URI);

        console.log('✅ CONNECTION SUCCESSFUL!');
        console.log('📊 Database:', mongoose.connection.db.databaseName);
        console.log('🏠 Host:', mongoose.connection.host);
        console.log('✨ Ready to seed data!');

    } catch (error) {
        console.error('❌ CONNECTION FAILED!');
        console.error('Error:', error.message);

        if (error.message.includes('bad auth')) {
            console.log('\n💡 Possible fixes:');
            console.log('   1. Check username and password in MongoDB Atlas');
            console.log('   2. Ensure user has "Read and write to any database" permission');
            console.log('   3. Check if IP address is whitelisted (0.0.0.0/0 for all)');
        }
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
}

testConnection();

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env'), override: true });

// User Schema (simple version)
const userSchema = new mongoose.Schema({
    id: String,
    name: String,
    role: String,
    balance: Number,
    points: Number,
    email: String,
    password: String
}, { strict: false });

const User = mongoose.model('User', userSchema);

async function getUserIds() {
    try {
        // Connect to MongoDB
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB!\n');

        // Fetch all users
        const users = await User.find({}).lean();

        if (users.length === 0) {
            console.log('❌ No users found in database.');
            return;
        }

        console.log(`📊 Found ${users.length} users:\n`);
        console.log('═'.repeat(80));
        console.log('MongoDB _id'.padEnd(30) + 'Custom ID'.padEnd(20) + 'Name'.padEnd(20) + 'Role');
        console.log('═'.repeat(80));

        users.forEach((user, index) => {
            const mongoId = user._id.toString();
            const customId = user.id || 'N/A';
            const name = user.name || 'N/A';
            const role = user.role || 'N/A';
            
            console.log(
                `${mongoId.padEnd(30)}${customId.padEnd(20)}${name.padEnd(20)}${role}`
            );
        });

        console.log('═'.repeat(80));
        console.log(`\n✅ Total Users: ${users.length}\n`);

        // Also show a JSON format for easy copy-paste
        console.log('📋 JSON Format (for easy reference):');
        console.log(JSON.stringify(users.map(u => ({
            _id: u._id,
            id: u.id,
            name: u.name,
            role: u.role,
            balance: u.balance,
            points: u.points
        })), null, 2));

    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        // Close connection
        await mongoose.connection.close();
        console.log('\n🔌 Database connection closed.');
        process.exit(0);
    }
}

getUserIds();

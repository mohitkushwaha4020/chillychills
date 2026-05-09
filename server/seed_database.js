import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env'), override: true });

// Import models
import User from './src/models/User.js';
import MenuItem from './src/models/MenuItem.js';
import Cook from './src/models/Cook.js';

// ============== SEED DATA ==============

const USERS = [
    {
        id: 'manager_test_001',
        name: 'Prime Manager',
        role: 'manager',
        password: 'manager123',
        balance: 10000,
        points: 500,
        email: 'manager@chillychills.com'
    },
    {
        id: 'admin_jack',
        name: 'Jack (Manager)',
        role: 'manager',
        password: 'manager123',
        balance: 5000,
        points: 300
    },
    {
        id: 'cook_test_001',
        name: 'Head Chef',
        role: 'cook',
        password: 'cook123',
        balance: 3000,
        points: 200,
        email: 'chef@chillychills.com'
    },
    {
        id: 'chef_mario',
        name: 'Mario (Cook)',
        role: 'cook',
        password: 'cook123',
        balance: 2000,
        points: 150
    },
    {
        id: 'student_test',
        name: 'Demo Student',
        role: 'student',
        password: 'student123',
        balance: 1000,
        points: 100,
        email: 'student@chillychills.com'
    },
    {
        id: 'student_sam',
        name: 'Sam (Student)',
        role: 'student',
        password: 'student123',
        balance: 800,
        points: 80
    },
    {
        id: 'demo',
        name: 'Demo User',
        role: 'student',
        password: 'student123',
        balance: 1500,
        points: 120
    }
];

const COOKS = [
    {
        cookId: 'cook_test_001',
        name: 'Head Chef',
        password: 'cook123',
        branch: 'A',
        mobileNo: '+91-9876543210',
        photo: 'https://i.pravatar.cc/150?img=12'
    },
    {
        cookId: 'chef_mario',
        name: 'Mario (Cook)',
        password: 'cook123',
        branch: 'B',
        mobileNo: '+91-9876543211',
        photo: 'https://i.pravatar.cc/150?img=13'
    }
];

const MENU_ITEMS = [
    // Burgers
    {
        id: 'burger-classic',
        name: 'Classic Burger',
        description: 'Juicy beef patty with fresh veggies and special sauce',
        price: 199,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        available: true,
        branch: 'All',
        isRefundable: false,
        isBestSeller: true
    },
    {
        id: 'burger-veg',
        name: 'Veggie Delight Burger',
        description: 'Crispy veggie patty with mayo and lettuce',
        price: 149,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400',
        available: true,
        branch: 'All',
        isRefundable: false
    },
    {
        id: 'burger-cheese',
        name: 'Cheese Burst Burger',
        description: 'Double cheese patty with melted cheddar',
        price: 229,
        category: 'Burgers',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400',
        available: true,
        branch: 'All',
        isRefundable: false,
        isDailySpecial: true
    },
    // Pizza
    {
        id: 'pizza-margherita',
        name: 'Margherita Pizza',
        description: 'Classic tomato sauce with fresh mozzarella',
        price: 299,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        available: true,
        branch: 'All',
        isRefundable: false,
        isBestSeller: true
    },
    {
        id: 'pizza-veggie',
        name: 'Veggie Supreme Pizza',
        description: 'Loaded with fresh vegetables and cheese',
        price: 349,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400',
        available: true,
        branch: 'All',
        isRefundable: false
    },
    // Sides
    {
        id: 'fries-regular',
        name: 'French Fries',
        description: 'Crispy golden fries with salt',
        price: 99,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
        available: true,
        branch: 'All',
        isRefundable: true
    },
    {
        id: 'fries-cheese',
        name: 'Cheese Fries',
        description: 'Fries topped with melted cheese',
        price: 129,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1630431341973-02e1d474bfeb?w=400',
        available: true,
        branch: 'All',
        isRefundable: true
    },
    {
        id: 'nuggets',
        name: 'Chicken Nuggets',
        description: '6 pieces of crispy chicken nuggets',
        price: 149,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        available: true,
        branch: 'All',
        isRefundable: false
    },
    // Beverages
    {
        id: 'coke',
        name: 'Coca Cola',
        description: 'Chilled Coca-Cola 330ml',
        price: 50,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
        available: true,
        branch: 'All',
        isRefundable: true,
        isBestSeller: true
    },
    {
        id: 'sprite',
        name: 'Sprite',
        description: 'Refreshing lemon-lime soda',
        price: 50,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=400',
        available: true,
        branch: 'All',
        isRefundable: true
    },
    {
        id: 'coffee',
        name: 'Cold Coffee',
        description: 'Iced coffee with cream',
        price: 89,
        category: 'Beverages',
        image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
        available: true,
        branch: 'All',
        isRefundable: true,
        isDailySpecial: true
    },
    // Indian
    {
        id: 'maggie',
        name: 'Maggie Noodles',
        description: 'Classic masala Maggie',
        price: 60,
        category: 'Indian',
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
        available: true,
        branch: 'All',
        isRefundable: false
    },
    {
        id: 'samosa',
        name: 'Samosa (2 pcs)',
        description: 'Crispy samosas with chutney',
        price: 40,
        category: 'Indian',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        available: true,
        branch: 'All',
        isRefundable: true,
        isBestSeller: true
    },
    {
        id: 'pakora',
        name: 'Mix Pakora',
        description: 'Assorted vegetable fritters',
        price: 80,
        category: 'Indian',
        image: 'https://images.unsplash.com/photo-1626692933281-cecdd938372b?w=400',
        available: true,
        branch: 'All',
        isRefundable: true
    },
    // Desserts
    {
        id: 'brownie',
        name: 'Chocolate Brownie',
        description: 'Warm chocolate brownie with vanilla ice cream',
        price: 129,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
        available: true,
        branch: 'All',
        isRefundable: false
    },
    {
        id: 'icecream',
        name: 'Ice Cream Scoop',
        description: 'Choice of vanilla, chocolate, or strawberry',
        price: 70,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
        available: true,
        branch: 'All',
        isRefundable: true
    }
];

// ============== SEED FUNCTION ==============

async function seedDatabase() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB!\n');

        // === Seed Users ===
        console.log('👥 Seeding Users...');
        for (const userData of USERS) {
            const existing = await User.findOne({ id: userData.id });
            if (existing) {
                console.log(`   ⏭️  User ${userData.id} already exists, skipping...`);
            } else {
                const user = new User(userData);
                await user.save();
                console.log(`   ✅ Created user: ${userData.id} (${userData.name})`);
            }
        }
        console.log(`✅ Users seeded: ${USERS.length} total\n`);

        // === Seed Cooks ===
        console.log('👨‍🍳 Seeding Cooks...');
        for (const cookData of COOKS) {
            const existing = await Cook.findOne({ cookId: cookData.cookId });
            if (existing) {
                console.log(`   ⏭️  Cook ${cookData.cookId} already exists, skipping...`);
            } else {
                const cook = new Cook(cookData);
                await cook.save();
                console.log(`   ✅ Created cook: ${cookData.cookId} (${cookData.name})`);
            }
        }
        console.log(`✅ Cooks seeded: ${COOKS.length} total\n`);

        // === Seed Menu Items ===
        console.log('🍔 Seeding Menu Items...');
        for (const itemData of MENU_ITEMS) {
            const existing = await MenuItem.findOne({ id: itemData.id });
            if (existing) {
                console.log(`   ⏭️  Menu item ${itemData.id} already exists, skipping...`);
            } else {
                const item = new MenuItem(itemData);
                await item.save();
                console.log(`   ✅ Created menu item: ${itemData.name} (₹${itemData.price})`);
            }
        }
        console.log(`✅ Menu items seeded: ${MENU_ITEMS.length} total\n`);

        console.log('═'.repeat(60));
        console.log('🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY! 🎉');
        console.log('═'.repeat(60));
        console.log('\n📊 Summary:');
        console.log(`   • Users: ${USERS.length}`);
        console.log(`   • Cooks: ${COOKS.length}`);
        console.log(`   • Menu Items: ${MENU_ITEMS.length}`);
        console.log('\n🔐 Test Login Credentials:');
        console.log('   Manager: manager_test_001 / manager123');
        console.log('   Cook: cook_test_001 / cook123');
        console.log('   Student: student_test / student123');
        console.log('   Demo: demo / student123');
        console.log('\n');

    } catch (error) {
        console.error('❌ Seeding Error:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed.');
        process.exit(0);
    }
}

// Run the seed function
seedDatabase();

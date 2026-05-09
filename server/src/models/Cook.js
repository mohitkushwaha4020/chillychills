import mongoose from 'mongoose';

const cookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    cookId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    photo: {
        type: String,
        default: ''
    },
    mobileNo: {
        type: String,
        required: true,
        trim: true
    },
    branch: {
        type: String,
        default: 'A',
        enum: ['A', 'B', 'C', 'All']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Number,
        default: () => Date.now()
    }
}, {
    timestamps: true
});

const Cook = mongoose.model('Cook', cookSchema);
export default Cook;

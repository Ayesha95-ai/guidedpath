const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true // Ek email se do account nahi ban sakte
    },
    password: { 
        type: String, 
        required: true 
    },
    progress: { 
        type: Array, 
        default: [] // Beginner ke liye progress khali shuru hogi
    }
}, { timestamps: true }); // Isse pata chalega account kab bana

module.exports = mongoose.model('User', UserSchema);
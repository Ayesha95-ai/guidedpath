const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    
    // Progress Data
    completedTasks: { type: Number, default: 0 },
    overallProgress: { type: Number, default: 0 },
    
    // Lists (Arrays)
    skillsGained: { type: Array, default: [] }, // Skills ke naam yahan honge
    activePaths: { type: Array, default: [] },  // Roadmaps ke naam yahan honge
    activities: [
        {
            text: { type: String },
            date: { type: Date, default: Date.now }
        }
    ]
});

module.exports = mongoose.model('User', UserSchema);
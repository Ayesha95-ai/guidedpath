const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); 

// --- ROUTES ---
// 1. Auth Route (Login/Signup ke liye)
app.use('/api/auth', require('./routes/auth'));

// 2. User Routes (Progress aur Profile ke liye)
// NOTE: Ensure karein ke 'routes' folder mein 'userRoutes.js' file maujood hai!
app.use('/api/users', require('./routes/userRoutes'));

// Check Route
app.get('/', (req, res) => {
    res.send("NextStep API is Running! 🚀");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected! ✅"))
    .catch((err) => console.log("DB Connection Error: ", err));

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is moving on http://localhost:${PORT}`);
});
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware (Data exchange ko asaan banane ke liye)
app.use(cors());
app.use(express.json()); 

// Routes
app.use('/api/auth', require('./routes/auth'));

// Check Route (Taake pata chale server chal raha hai)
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
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SIGNUP ROUTE
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check karna ke user pehle se toh nahi hai
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User already exists" });

        // Password ko encrypt karna (Security)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Naya User banana
        user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();
        res.status(201).json({ msg: "User registered successfully! 🎉" });

    } catch (err) {
        res.status(500).send("Server Error");
    }
});
// --- LOGIN ROUTE (Ye missing tha, ab add karein) ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check karein ke user hai ya nahi
        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "User does not exist" });

        // 2. Password match karein
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

        // 3. Token generate karein
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({
            token,
            msg: "Login Successful! Welcome Back. ✅",
            user: { id: user._id, name: user.name, email: user.email }
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

module.exports = router;
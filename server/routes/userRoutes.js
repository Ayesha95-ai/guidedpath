const express = require('express');
const router = express.Router();
const User = require('../models/User');

// --- 1. Progress aur Skills Update ---
router.post('/update-progress', async (req, res) => {
    const { email, completedTasks, overallProgress, skillsGained } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email },
            { completedTasks, overallProgress, skillsGained },
            { new: true }
        );
        res.json({ message: "Progress & Skills synced!", user });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// --- 2. Activity Save Karein ---
router.post('/add-activity', async (req, res) => {
    const { email, taskName } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email },
            { $push: { activities: { $each: [{ text: `Completed: ${taskName}` }], $position: 0 } } },
            { new: true }
        );
        res.json(user.activities.slice(0, 10));
    } catch (err) {
        res.status(500).json({ error: "Activity fail" });
    }
});

// --- 3. Naya Path Activate Karein ---
router.post('/activate-path', async (req, res) => {
    const { email, pathName } = req.body;
    try {
        const user = await User.findOneAndUpdate(
            { email },
            { $addToSet: { activePaths: pathName } }, // $addToSet duplicate se bachata hai
            { new: true }
        );
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: "Path fail" });
    }
});

// --- 4. Profile Fetch Karein ---
router.get('/profile/:email', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.email });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: "Fetch error" });
    }
});

module.exports = router;
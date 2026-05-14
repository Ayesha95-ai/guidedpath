const User = require('../models/User');

exports.updateProgress = async (req, res) => {
    try {
        const { email, completedTasks, progress } = req.body;
        const updatedUser = await User.findOneAndUpdate(
            { email: email },
            { completedTasks: completedTasks, overallProgress: progress },
            { new: true }
        );
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json({ message: "Error updating progress", error: err });
    }
};
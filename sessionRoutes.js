const express = require("express");
const router = express.Router();

const StudySession = require("../models/StudySession");

// Add Study Session
router.post("/add", async (req, res) => {
    try {
        const {
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            userId
        } = req.body;

        const newSession = new StudySession({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: userId
        });

        await newSession.save();

        res.status(201).json({
            message: "Study Session Added Successfully!",
            session: newSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// View Study Sessions
router.get("/all/:userId", async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.params.userId
        });

        res.json(sessions);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Study Session
router.put("/update/:id", async (req, res) => {
    try {
        const updatedSession =
            await StudySession.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

        if (!updatedSession) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.json({
            message: "Study Session Updated Successfully!",
            session: updatedSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Study Session
router.delete("/delete/:id", async (req, res) => {
    try {
        const deletedSession =
            await StudySession.findByIdAndDelete(req.params.id);

        if (!deletedSession) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.json({
            message: "Study Session Deleted Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;

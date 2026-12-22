const mongoose = require("mongoose");

const studySessionSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true
    },
    topic: {
        type: String,
        required: true
    },
    studyDate: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    reminderTime: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

module.exports = mongoose.model("StudySession", studySessionSchema);

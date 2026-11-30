var mongoose = require('mongoose');

// Schema for workout entries
var workoutSchema = new mongoose.Schema({
    exerciseName: {
        type: String,
        required: true
    },
    muscleGroup: {
        type: String,
        required: true
    },
    workoutDate: {
        type: Date,
        required: true
    },
    sets: {
        type: Number,
        required: true,
        min: 1
    },
    reps: {
        type: Number,
        required: true,
        min: 1
    },
    weight: {
        type: Number,
        required: true,
        min: 0
    },
    notes: {
        type: String
    }
});

module.exports = mongoose.model('Workout', workoutSchema);
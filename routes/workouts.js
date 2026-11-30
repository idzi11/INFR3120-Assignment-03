let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// Source: INFR3120 CRUD Part-1, routes/book.js
// connect my router with my model
let Workout = require('../models/workout');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Workoutlist = await Workout.find();
        res.render('workouts/list',{
            title:'Workouts',
            Workoutlist:Workoutlist
        })
    }
    catch(err){
        console.log(err);
        res.render('workouts/list',{
            error:'Error on Server'
        })
    }
})
/* Create Operation */

/* Create Operation */
router.get('/add',(req,res,next) => {
    res.render('workouts/add',{
        title:'Add Workout'
    })
})

router.post('/add',async(req,res,next) => {
    try{
        let workout = {
            exerciseName: req.body.exerciseName,
            muscleGroup: req.body.muscleGroup,
            workoutDate: req.body.workoutDate,
            sets: req.body.sets,
            reps: req.body.reps,
            weight: req.body.weight,
            notes: req.body.notes
        };

        await Workout.create(workout);
        res.redirect('/workouts');
    }
    catch(err){
        console.log(err);
        next(err);
    }
})

/* Update Operation */

/* Delete Operation */

module.exports = router;
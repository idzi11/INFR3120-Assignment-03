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

/* Update Operation */

/* Delete Operation */

module.exports = router;
var express = require('express');
var router = express.Router();
var passport = require('passport');

// Display login page
router.get('/login', function(req, res, next){
    res.render('login', {
        title: 'Login'
    });
});

// Google authentication
// Reference: https://www.passportjs.org/packages/passport-google-oauth20/
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

// Google callback after authentication
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login'
    }),
    function(req, res){
        res.redirect('/workouts');
    }
);

// GitHub authentication
// Reference: https://www.passportjs.org/packages/passport-github2/
router.get('/github', passport.authenticate('github'));

// GitHub callback after authentication
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login'
    }),
    function(req, res){
        res.redirect('/workouts');
    }
);

// Logout authenticated user
router.post('/logout', function(req, res, next){
    req.logout(function(err){
        if(err){
            return next(err);
        }
        res.redirect('/');
    });
});

module.exports = router;
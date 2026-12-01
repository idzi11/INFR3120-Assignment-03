var passport = require('passport');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
var GitHubStrategy = require('passport-github2').Strategy;

// Google authentication strategy
// Reference: https://www.passportjs.org/packages/passport-google-oauth20/

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
},
function(accessToken, refreshToken, profile, done){
    return done(null, {
        id: profile.id,
        displayName: profile.displayName,
        provider: 'google'
    });
}));

// GitHub authentication strategy
// Reference: https://www.passportjs.org/packages/passport-github2/

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
},
function(accessToken, refreshToken, profile, done){
    return done(null, {
        id: profile.id,
        displayName: profile.displayName || profile.username,
        provider: 'github'
    });
}));

// Store user information in the session
passport.serializeUser(function(user, done){
    done(null, user);
});

// Retrieve user information from the session
passport.deserializeUser(function(user, done){
    done(null, user);
});
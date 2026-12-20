const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/user');

passport.use(new LocalStrategy(
    { usernameField: 'email' },
    async (email, password, done) => {
        try {
            const user = await User.findOne({ email }).exec();

            // Same message for both cases so we don't reveal which emails are registered.
            if (!user || !user.validPassword(password)) {
                return done(null, false, { message: 'Incorrect email or password' });
            }
            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }
));

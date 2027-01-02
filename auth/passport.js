const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const db = require('../db/queries');
const bcrypt = require('bcryptjs');

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            const user = await db.getUserByUsername(username);
            if (!user) {
                return done(null, false, { message: "Invalid username or password" });
            }

            const result = await bcrypt.compare(password, user.password);
            if (!result) {
                return done(null, false, { message: "Invalid username or password" });
            }

            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }),
);

passport.serializeUser(
    (user, done) => {
        return done(null, user.id);
    },
);

passport.deserializeUser(
    async (id, done) => {
        try {
            const user = await db.getUserById(id);
            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }
);
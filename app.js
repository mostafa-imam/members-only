const express = require('express');
const session = require('express-session');
const path = require('node:path');
const pgSession = require('connect-pg-simple')(session);
const { pool } = require('./db/pool.js');
const passport = require('passport');
require('./auth/passport.js');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: new pgSession({
        pool: pool,
        tableName: 'user_sessions',
    }),
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => {
    res.send('<h1>Members Only</h1>');
});

app.use('/', (err, req, res, next) => {
    console.error(err);
    res.status(500).send('<h1>Internal Server Error</h1>');
});

app.listen(3000, () => {
    console.log("App is running at http://localhost:3000");
}).on('error', (error) => {
    console.error(error);
    throw error;
})
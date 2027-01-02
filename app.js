const express = require('express');
const session = require('express-session');
const path = require('node:path');
const pgSession = require('connect-pg-simple')(session);
const { pool } = require('./db/pool.js');
const passport = require('passport');
require('./auth/passport.js');

const { indexRouter } = require('./routes/index-router.js');
const { registerRouter } = require('./routes/register-router.js');
const { loginRouter } = require('./routes/login-router.js');
const { myMessagesRouter } = require('./routes/my-messages-router.js');
const { newMessageRouter } = require('./routes/new-message-router.js');
const { membershipRouter } = require('./routes/membership-router.js');
const { adminshipRouter } = require('./routes/adminship-router.js');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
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
app.use((req, res, next) => {
    res.locals.currentUser = req.user ? req.user : {};
    next();
});

app.use('/adminship', adminshipRouter);
app.use('/membership', membershipRouter);
app.use('/my-messages', myMessagesRouter);
app.use('/new-message', newMessageRouter);
app.use('/login', loginRouter);
app.use('/register', registerRouter);
app.use('/', indexRouter);

app.use('/', (err, req, res, next) => {
    console.error(err);
    res.status(500).render('internal-server-error.ejs');
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`App is running at http://localhost:${process.env.PORT || 3000}`);
}).on('error', (error) => {
    console.error(error);
    throw error;
})
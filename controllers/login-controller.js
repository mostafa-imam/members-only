const passport = require('passport');

async function loginGet(req, res) {

    if (Object.keys(res.locals.currentUser).length > 0) {
        res.redirect('/');
        return;
    }
    if (!req.session.messages) {
        res.render('login-form.ejs', { messages: [] });
        return;
    };
    const messages = req.session.messages.map((message) => { return { msg: message } });
    res.render('login-form.ejs', { messages: messages });
    req.session.messages = [];
};

const loginPost = [
    passport.authenticate('local', {
        successRedirect: '/',
        failureRedirect: "/login",
        failureMessage: true,
    }),
]

module.exports = {
    loginGet,
    loginPost,
}
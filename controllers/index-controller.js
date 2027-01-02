const db = require('../db/queries.js');

async function indexGet(req, res) {
    const messages = await db.getEveryMessageEver();
    res.render('index.ejs', { messages: messages });
};

async function fourZeroFourGet(req, res) {
    res.status(404).render('four-zero-four.ejs');
}

async function logoutPost(req, res, next) {
    if (!req.isAuthenticated()) return res.redirect('/');
    req.logout((error) => {
        if (error) return next(error);
        res.redirect('/');
    });
};

async function deleteMessagePost(req, res, next) {
    try {
        if (Object.keys(res.locals.currentUser).length > 0 && res.locals.currentUser.admin_status) {
            const { messageId } = req.params;
            await db.deleteMessageById(messageId);
            res.redirect('/');
        } else {
            res.redirect('/');
        }
    } catch (error) {
        console.error(error);
        next(error);
    }
}

module.exports = {
    indexGet,
    fourZeroFourGet,
    logoutPost,
    deleteMessagePost,
}
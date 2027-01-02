const db = require('../db/queries.js');

async function myMessagesGet(req, res, next) {
    try {
        if (Object.keys(res.locals.currentUser).length === 0) {
            res.redirect('/');
            return;
        }

        const messages = await db.getEveryMessageOfASpecificUserByUserId(res.locals.currentUser.id);

        const updatedMessages = messages.map((message) => {
            if (message.user_id === res.locals.currentUser.id) {
                return { ...message, owner: true };
            };
            if (message.user_id !== res.locals.currentUser.id) {
                return { ...message, owner: false };
            };
        });

        res.render('my-messages.ejs', { messages: updatedMessages });
    } catch (error) {
        console.error(error);
        next(error);
    }
}

module.exports = {
    myMessagesGet,
}
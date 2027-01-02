const db = require('../db/queries.js');
const {
    body,
    validationResult,
    matchedData
} = require('express-validator');

const validateMessage = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage("Please give a title to your message.")
        .isString()
        .withMessage('Invalid message title.')
        .isLength({ min: 5, max: 200 })
        .withMessage('Message title must be between 5 and 200 characters.'),
    body('content')
        .trim()
        .notEmpty()
        .withMessage("Please add content to your message.")
        .isString()
        .withMessage('Invalid message content.')
        .isLength({ min: 5, max: 1000 })
        .withMessage('Message content must be between 5 and 1000 characters.'),
];

async function newMessageGet(req, res) {
    if (Object.keys(res.locals.currentUser).length === 0) {
        res.redirect('/');
        return;
    }
    res.render('new-message-form.ejs');
};

const newMessagePost = [
    ...validateMessage,
    async (req, res, next) => {
        if (Object.keys(res.locals.currentUser).length === 0) {
            res.redirect('/');
            return;
        };
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).render('new-message-form.ejs', { errors: errors.array() })
                return;
            }
            const {
                title,
                content
            } = matchedData(req);
            const userId = res.locals.currentUser.id;
            await db.createMessage(title, content, userId);
            res.redirect('/')
        } catch (error) {
            console.error(error);
            next(error);
        };
    }
];

module.exports = {
    newMessageGet,
    newMessagePost,
}
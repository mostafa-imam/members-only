const db = require('../db/queries.js');
const {
    matchedData,
    body,
    validationResult
} = require('express-validator');

const validatePasscode = [
    body('adminshipSecretPasscode')
        .notEmpty()
        .withMessage('Please enter a passcode to become an admin.')
]

async function adminshipGet(req, res) {
    if (Object.keys(res.locals.currentUser).length === 0 || res.locals.currentUser.admin_status || !res.locals.currentUser.membership_status) {
        res.redirect('/');
        return;
    }
    res.render('join.ejs', { becoming: "An Admin", join_membership: false, join_admin: true });
}

const adminshipPost = [
    ...validatePasscode,
    async (req, res, next) => {
        if (Object.keys(res.locals.currentUser).length === 0) {
            res.redirect('/');
            return;
        }
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).render('join.ejs', { becoming: "An Admin", join_membership: false, join_admin: true, errors: errors.array() })
                return;
            };
            const { adminshipSecretPasscode } = matchedData(req);
            const result = adminshipSecretPasscode === process.env.ADMINSHIP_SECRET_PASSCODE;
            if (result) {
                const userId = res.locals.currentUser.id;
                await db.updateAdminStatus(userId);
                res.redirect('/')
                return;
            } else {
                res.status(400).render('join.ejs', { becoming: "An Admin", join_membership: false, join_admin: true, errors: [{ msg: "Incorrect admin passcode. Please try again." }] })
                return;
            }
        } catch (error) {
            console.error(error);
            next(error);
        }
    }
]

module.exports = {
    adminshipGet,
    adminshipPost,
}
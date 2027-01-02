const db = require('../db/queries.js');
const {
    matchedData,
    body,
    validationResult
} = require('express-validator');

const validatePasscode = [
    body('membershipSecretPasscode')
        .notEmpty()
        .withMessage('Please enter a passcode to become a member.')
];

async function membershipGet(req, res) {
    if (Object.keys(res.locals.currentUser).length === 0 || res.locals.currentUser.membership_status) {
        res.redirect('/');
        return;
    }
    res.render('join.ejs', { becoming: "A Member", join_membership: true, join_admin: false });
};

const membershipPost = [
    ...validatePasscode,
    async (req, res, next) => {
        if (Object.keys(res.locals.currentUser).length === 0) {
            res.redirect('/');
            return;
        }
        try {
            let errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).render('join.ejs', { becoming: "A Member", join_membership: true, join_admin: false, errors: errors.array() });
                return;
            };
            const { membershipSecretPasscode } = matchedData(req);
            const result = membershipSecretPasscode === process.env.MEMBERSHIP_SECRET_PASSCODE;
            if (result) {
                const userId = res.locals.currentUser.id;
                await db.updateMembershipStatus(userId);
                res.redirect('/');
            } else {
                res.status(400).render('join.ejs', { becoming: "A Member", join_membership: true, join_admin: false, errors: [{ msg: "Incorrect membership passcode. Please try again." }] });
                return;
            };
        } catch (error) {
            console.error(error);
            next(error);
        };
    }
];

module.exports = {
    membershipGet,
    membershipPost,
};
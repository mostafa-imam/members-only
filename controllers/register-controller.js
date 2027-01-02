const db = require('../db/queries.js');
const bcrypt = require('bcryptjs');
const {
    matchedData,
    body,
    validationResult
} = require('express-validator');

const validateUser = [
    body('firstName')
        .trim()
        .notEmpty()
        .withMessage('First name is required.')
        .bail()
        .isString()
        .withMessage('Invalid first name.')
        .bail()
        .isLength({ min: 1, max: 50 })
        .withMessage('First name must be between 1 and 50 characters.')
        .bail()
        .matches(/^[\p{L}][\p{L}' -]*$/u)
        .withMessage('First name must start with a letter, followed by zero or more characters, apostrophes, spaces or hyphens.'),
    body('lastName')
        .trim()
        .notEmpty()
        .withMessage('Last name is required.')
        .bail()
        .isString()
        .withMessage('Invalid last name.')
        .bail()
        .isLength({ min: 1, max: 50 })
        .withMessage('Last name must be between 1 and 50 characters.')
        .bail()
        .matches(/^[\p{L}][\p{L}' -]*$/u)
        .withMessage('Last name must start with a letter, followed by zero or more characters, apostrophes, spaces or hyphens.'),
    body('username')
        .trim()
        .notEmpty()
        .withMessage('username is required.')
        .bail()
        .isString()
        .withMessage("Invalid username.")
        .bail()
        .isLength({ min: 1, max: 50 })
        .withMessage('Username must be between 1 and 50 characters.')
        .bail()
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Only uppercase and lowercase characters, numbers, underscores are allowed in usernames.')
        .bail()
        .custom(async (value) => {
            const user = await db.getUserByUsername(value);
            if (user) {
                throw new Error("Username already in use.");
            };
            return true;
        })
        .withMessage('Username already in use.'),
    body('password')
        .notEmpty()
        .withMessage("Password is required.")
        .bail()
        .isLength({ min: 6, max: 70 })
        .withMessage('Passwords must be between 6 and 70 characters.'),
    body('confirmPassword')
        .notEmpty()
        .withMessage("Please confirm your password.")
        .bail()
        .custom((value, { req }) => {
            return value === req.body.password;
        })
        .withMessage('Passwords do not match.')
]

async function registerGet(req, res) {
    if (Object.keys(res.locals.currentUser).length === 0) {
        res.render('register-form.ejs', { errors: null, user: {} });
    } else {
        res.redirect('/');
    }
}

const registerPost = [
    ...validateUser,
    async (req, res, next) => {
        try {
            const errors = validationResult(req);

            let user = {
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                username: req.body.username,
            };

            if (!errors.isEmpty()) {
                res.status(400).render('register-form.ejs', { errors: errors.array(), user: user });
                return;
            };

            const {
                firstName,
                lastName,
                username,
                password
            } = matchedData(req);

            const hashedPassword = await bcrypt.hash(password, 10);
            await db.createUser(firstName, lastName, username, hashedPassword);

            res.redirect('/login');
        } catch (error) {
            console.error(error);
            next(error);
        }
    },
];

module.exports = {
    registerGet,
    registerPost,
}
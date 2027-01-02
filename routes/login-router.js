const { Router } = require('express');
const {
    loginGet,
    loginPost,
} = require('../controllers/login-controller.js');

const loginRouter = new Router();

loginRouter.get('/', loginGet);
loginRouter.post('/', loginPost);

module.exports = {
    loginRouter,
}
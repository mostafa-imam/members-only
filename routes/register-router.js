const { Router } = require('express');
const {
    registerGet,
    registerPost
} = require('../controllers/register-controller.js');

const registerRouter = new Router();

registerRouter.get('/', registerGet);
registerRouter.post('/', registerPost);

module.exports = {
    registerRouter,
}
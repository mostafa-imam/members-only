const { Router } = require('express');
const {
    newMessageGet,
    newMessagePost,
} = require('../controllers/new-message-controller.js');

const newMessageRouter = new Router();

newMessageRouter.get('/', newMessageGet);
newMessageRouter.post('/', newMessagePost);

module.exports = {
    newMessageRouter,
}
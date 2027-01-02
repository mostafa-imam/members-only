const { Router } = require('express');
const {
    myMessagesGet,
} = require('../controllers/my-messages-controller.js');

const myMessagesRouter = new Router();

myMessagesRouter.get('/', myMessagesGet);

module.exports = {
    myMessagesRouter,
}
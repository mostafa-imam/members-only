const { Router } = require('express');
const {
    indexGet,
    fourZeroFourGet,
    logoutPost,
    deleteMessagePost,
} = require('../controllers/index-controller.js');

const indexRouter = new Router();

indexRouter.post('/delete-message/:messageId', deleteMessagePost)
indexRouter.post('/logout', logoutPost);
indexRouter.get('/', indexGet);
indexRouter.get('/{*splat}', fourZeroFourGet);

module.exports = {
    indexRouter,
};
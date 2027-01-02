const { Router } = require('express');
const {
    adminshipGet,
    adminshipPost,
} = require('../controllers/adminship-controller.js');

const adminshipRouter = new Router();

adminshipRouter.get('/', adminshipGet);
adminshipRouter.post('/', adminshipPost);

module.exports = {
    adminshipRouter,
}
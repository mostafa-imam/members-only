const { Router } = require('express');
const {
    membershipGet,
    membershipPost,
} = require('../controllers/membership-controller.js');

const membershipRouter = new Router();

membershipRouter.get('/', membershipGet);
membershipRouter.post('/', membershipPost);

module.exports = {
    membershipRouter,
}
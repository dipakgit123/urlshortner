const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/linksController');

router.post('/', ctrl.createLink);
router.get('/', ctrl.listLinks);
router.get('/:code', ctrl.getLink);
router.delete('/:code', ctrl.deleteLink);

module.exports = router;

const express = require('express');
const router = express.Router();
const { createbook, getAllbooks, getbookById } = require('../controllers/book');

router.post('/', createbook);
router.get('/', getAllbooks);
router.get('/:id', getbookById);

module.exports = router;
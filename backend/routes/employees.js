const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const { getEmployees, uploadEmployees, clearEmployees } = require('../controllers/employeeController');

const upload = multer({ dest: 'uploads/' });

router.get('/', auth, getEmployees);

router.post('/upload', [auth, upload.single('file')], uploadEmployees);

router.delete('/clear', auth, clearEmployees);

module.exports = router;
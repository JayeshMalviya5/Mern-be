const express = require('express');
const authControlller = require('../controllers/auth.js')
const router = express.Router();

router.post("/login", authControlller.login);
router.post("/register", authControlller.register);


module.exports = router;
const express = require('express');
const authControlller = require('../controllers/auth.js')
const router = express.Router();

const validate = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validations/auth.validation');

router.post("/login", validate(loginSchema), authControlller.login);
router.post("/register", validate(registerSchema), authControlller.register);


module.exports = router;
const express = require('express');
const { createAccount, verifyOtp, login, logout, getMe } = require('../controllers/auth.controller');
const authenticateToken = require('../middlewares/auth.middleware');

const router = express.Router();

router.post("/create",createAccount)
router.post("/verify-otp",verifyOtp)
router.post("/login",login)
router.post("/logout",logout)
router.get("/me",authenticateToken,getMe)

module.exports = router;
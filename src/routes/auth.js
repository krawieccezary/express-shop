const express = require('express');

const authController = require('../controllers/auth');

const router = express.Router();

router.get('/login', authController.getLogin);
router.get('/signup', authController.getSignup);
router.get('/confirm-email/:token', authController.getConfirmEmail);
router.get('/forgot-password', authController.getForgotPassword);
router.get('/reset-password/:token', authController.getResetPassword);

router.post('/login', authController.postLogin);
router.post('/signup', authController.postSignup);
router.post('/forgot-password', authController.postForgotPassword);
router.post('/reset-password', authController.postResetPassword);
router.post('/logout', authController.postLogout);

module.exports = router;
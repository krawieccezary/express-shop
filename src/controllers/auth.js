const bcrypt = require('bcrypt');
const process = require('process');
const crypto = require('crypto');

const { sendMail } = require('../utils/transporter');
const User = require('../models/User');
const UserRoles = require("../enums/userRoles");

exports.getLogin = (req, res, next) => {
  return res.render('shop/login', {
    pageTitle: 'Login'
  });
}

exports.getSignup = (req, res, next) => {
  return res.render('shop/signup', {
    pageTitle: 'Signup'
  })
}

exports.postLogin = async (req, res, next) => {
  const user = await User.findOne({ where: { email: req.body.email }});
  
  if (!user) {
    req.session.flash = {
      message: 'Email or password is incorrect',
      type: 'error'
    }

    return res.redirect('/login');
  }

  const isPasswordCorrect = await bcrypt.compare(req.body.password, user.password);

  if (isPasswordCorrect) {
    req.session.user = user.toJSON();

    req.session.flash = {
      message: 'Success login',
      type: 'success'
    }
    
    return res.redirect('/');
  }

  req.session.flash = {
    message: 'Email or password is incorrect',
    type: 'error'
  }

  return res.redirect('/login');
}

exports.postSignup = async (req, res, next) => {
  if (req.body.password !== req.body.password_confirm) {
    return res.redirect('/signup')
  }

  const password = await bcrypt.hash(req.body.password, 12);

  const token = crypto.randomBytes(32).toString('hex');
  const tokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60);

  const user = User.build({
    name: req.body.name,
    surname: req.body.surname,
    email: req.body.email,
    password: password,
    roles: [UserRoles.USER],
    token: token,
    token_expires_at: tokenExpiresAt
  })

  await user.save();

  try {
    await sendMail(
      user.email, 
      'Login', 
      `You must confirm your email by clicking on the link below: ${process.env.APP_URL}/confirm-email/${token}`,
    );
  } catch (error) {
    console.error('Error sending email:', error);
  }

  return res.redirect('/login')
}

exports.getConfirmEmail = async (req, res, next) => {
  const user = await User.findOne({ where: { token: req.params.token }});

  if (!user) {
    return res.redirect('/login');
  }

  if (user.token_expires_at < new Date()) {
    return res.redirect('/login');
  }

  user.token = null;
  user.token_expires_at = null;
  user.active = true;
  await user.save();

  req.session.flash = {
    message: 'Email confirmed',
    type: 'success'
  }

  return res.redirect('/login');
}
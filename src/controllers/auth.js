const bcrypt = require('bcrypt');
const process = require('process');
const crypto = require('crypto');

const { sendMail } = require('../utils/transporter');
const User = require('../models/User');
const UserRoles = require("../enums/userRoles");
const Cart = require('../models/Cart');
const CartItem = require('../models/CartItem');

exports.getLogin = (req, res, next) => {
  return res.render('shop/auth/login', {
    pageTitle: 'Login'
  });
}

exports.getSignup = (req, res, next) => {
  return res.render('shop/auth/signup', {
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

  if (!isPasswordCorrect) {
    req.session.flash = {
      message: 'Email or password is incorrect',
      type: 'error'
    }
  
    return res.redirect('/login');
  }

  let cart = await Cart.findOne({ where: { userId: user.id }});

  if (!cart) {
    cart = await Cart.create({ userId: user.id });
  }

  if (req.session.cartItems) {
    await CartItem.destroy({
      where: {
          cartId: cart.id
      }
    });
    
    req.session.cartItems.forEach(item => {
      CartItem.create({
        cartId: cart.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      });
    });
  }

  await cart.save();

  req.session.isUserAdmin = user.isAdmin();
  req.session.user = user.toJSON();

  req.session.flash = {
    message: 'Success login',
    type: 'success'
  }
  
  return res.redirect('/');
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
      'Confirm email', 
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
    req.session.flash = {
      message: 'Token is invalid',
      type: 'error'
    }

    return res.redirect('/login');
  }

  if (user.token_expires_at < new Date()) {
    req.session.flash = {
      message: 'Token is expired',
      type: 'error'
    }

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

exports.getForgotPassword = (req, res, next) => {
  return res.render('shop/auth/forgot-password', {
    pageTitle: 'Forgot Password'
  });
}

exports.postForgotPassword = async (req, res, next) => {
  const user = await User.findOne({ where: { email: req.body.email }});

  if (user) {
    const token = crypto.randomBytes(32).toString('hex'); 
    const tokenExpiresAt = new Date(Date.now() + 1000 * 60 * 60);

    user.token = token;
    user.token_expires_at = tokenExpiresAt;
    await user.save();
    
    try {
      await sendMail(
        user.email, 
        'Reset password', 
        `You must reset your password by clicking on the link below: ${process.env.APP_URL}/reset-password/${token}`
      );
    } catch (error) {
      req.session.flash = {
        message: 'Error sending email',
        type: 'error'
      }
    }
  }

  req.session.flash = {
    message: 'If email is registered, you will receive an email to reset your password',
    type: 'success'
  }

  return res.redirect('/forgot-password');
}

exports.getResetPassword = async (req, res, next) => {
  const user = await User.findOne({ where: { token: req.params.token }});

  if (!user) {
    req.session.flash = {
      message: 'Token is invalid',    
      type: 'error'
    }

    return res.redirect('/forgot-password');
  }

  if (user.token_expires_at < new Date()) {
    req.session.flash = {
      message: 'Token is expired',
      type: 'error'
    }

    return res.redirect('/forgot-password');
  }

  return res.render('shop/auth/reset-password', {
    pageTitle: 'Reset Password',
    token: req.params.token
  });
}

exports.postResetPassword = async (req, res, next) => {
  if (req.body.password !== req.body.password_confirm) {
    req.session.flash = {
      message: 'Passwords do not match',  
      type: 'error'
    }

    return res.redirect(`/reset-password/${req.body.token}`)
  }

  const user = await User.findOne({ where: { token: req.body.token }});

  if (!user) {
    req.session.flash = {
      message: 'Token is invalid',  
      type: 'error'
    }

    return res.redirect('/forgot-password');
  }

  if (user.token_expires_at < new Date()) {
    req.session.flash = {
      message: 'Token is expired',
      type: 'error'
    }

    return res.redirect('/forgot-password');
  }

  user.password = await bcrypt.hash(req.body.password, 12);
  user.token = null;
  user.token_expires_at = null;
  await user.save();

  req.session.flash = {
    message: 'Password reset successfully',
    type: 'success'
  }

  return res.redirect('/login');
}


exports.postLogout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      req.session.flash = {
        message: 'Error logging out',
        type: 'error'
      }

      return res.redirect('/profile');
    }

    return res.redirect('/');
  });
}




const bcrypt = require('bcrypt');

const transporter = require('../utils/transporter');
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

  transporter.sendMail({
    from: 'webmaster@localhost',
    to: req.body.email,
    subject: 'Login',
    text: `Hello ${user.name} ${user.surname}, you logged in successfully`,
    html: `<h1>Hello ${user.name} ${user.surname}, you logged in successfully</h1>`
  }).then(() => {
    console.log('Email sent');
  }
  ).catch(err => {
    console.error('Error sending email:', err);
  });
  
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

  const user = User.build({
    name: req.body.name,
    surname: req.body.surname,
    email: req.body.email,
    password: password,
    roles: [UserRoles.USER]
  })

  await user.save();

  return res.redirect('/login')
}
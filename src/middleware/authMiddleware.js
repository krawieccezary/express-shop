module.exports = (role = null) => {
  return (req, res, next) => {
    if (!req.session.user) {
      // return res.redirect('/login');
      return res.redirect('/login');
    }

    if (!role) {
      return res.status(500).send('Internal Server Error');
    }

    if (role && !req.session.user.roles.includes(role)) {
      return res.redirect('/');
    }

    next();
  }
}
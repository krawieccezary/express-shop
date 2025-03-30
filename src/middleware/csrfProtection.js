const Tokens = require('csrf');

module.exports = (req, res, next) => {
  const tokens = new Tokens();
  
  if (req.method === 'GET' && !req.path.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|eot)$/i)) {
    const secret = tokens.secretSync();
    const token = tokens.create(secret);

    req.session.csrfSecret = secret;
    res.locals.csrfToken = token;
  }

  if (req.method === 'POST') {
    if (!req.body._csrfToken) {
      return res.status(403).send('CSRF token not found');
    }
    
    if (!tokens.verify(req.session.csrfSecret, req.body._csrfToken)) {
      return res.status(403).send('Invalid CSRF token');
    }
  }

  return next();
}

const Tokens = require('csrf');

module.exports = (req, res, next) => {
  const tokens = new Tokens();
  
  if (req.method === 'GET' && !req.path.match(/\.(js|json|css|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|eot)$/i)) {
    const secret = tokens.secretSync();
    const token = tokens.create(secret);

    req.session.csrfSecret = secret;
    res.locals.csrfToken = token;
  }

  if (req.method === 'POST') {
    const csrfToken = req.headers['csrf-token'] || req.body._csrfToken;

    if (!csrfToken) {
      return res.status(403).send('CSRF token is missing');
    }
    
    if (!tokens.verify(req.session.csrfSecret, csrfToken)) {
      return res.status(403).send('Invalid CSRF token');
    }
  }

  return next();
}

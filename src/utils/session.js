const session = require('express-session');
const SequelizeStore = require("connect-session-sequelize")(session.Store);

const database = require('./database');

const sessionStore = new SequelizeStore({
  db: database,
  expiration: 60 * 60 * 1000
});

sessionStore.sync();

const sessionMiddleware = session({
  secret: 'my secret',
  store: sessionStore,
  resave: false,
  saveUninitialized: false
});

module.exports = sessionMiddleware;
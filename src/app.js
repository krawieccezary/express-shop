const path = require('path');

const express = require('express');
const bodyParser = require('body-parser');
const { Liquid } = require('liquidjs');

const adminRoutes = require('./routes/admin');
const frontRoutes = require('./routes/shop');
const errorController = require('./controllers/error');

const app = express();

const liquidEngine = new Liquid({
  cache: process.env.NODE_ENV === 'production',
  layouts: './src/views/layouts'
});

app.engine('liquid', liquidEngine.express());
app.set('views', './src/views');
app.set('view engine', 'liquid');

app.get((req, res, next) => {
  console.log('REQUEST_TEST', req);
  liquidEngine.options.globals = {
    ...liquidEngine.options.globals,
    currentPath: req.path
  };

  console.log(liquidEngine.options.globals);
  next();
})

app.use(bodyParser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname, '..', 'public')))

app.use('/admin', adminRoutes);
app.use(frontRoutes);

app.use('/', errorController.get404);

app.listen(3000);
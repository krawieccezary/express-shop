const path = require('path');

const express = require('express');
const bodyParser = require('body-parser');
const { Liquid } = require('liquidjs');
const { createServer } = require('vite');

const adminRoutes = require('./routes/admin');
const frontRoutes = require('./routes/shop');
const authRoutes = require('./routes/auth');
const errorController = require('./controllers/error');

const shopApiRoutes = require('./routes/api/shop');

const database = require('./utils/database');
const session = require('./utils/session');
const sessionMiddleware = require('./middleware/sessionMiddleware');
const authorize = require('./middleware/authMiddleware');
const csrf = require('./middleware/csrfProtection');
const flashMessageMiddleware = require('./middleware/flashMessageMiddleware');

const app = express();
const isDev = process.env.NODE_ENV !== 'production';

const liquidEngine = new Liquid({
  cache: !isDev,
  layouts: './src/views/layouts',
  partials: [
    './src/views/shop/components'
  ]
});

const User = require('./models/User');
const Cart = require('./models/Cart');
const CartItem = require('./models/CartItem');
const Product = require('./models/Product');

User.hasOne(Cart, { foreignKey: 'userId', onDelete: 'CASCADE' });
Cart.belongsTo(User, { foreignKey: 'userId' });

Cart.hasMany(CartItem, { foreignKey: 'cartId', onDelete: 'CASCADE' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });
CartItem.belongsTo(Product);

(async () => {
  let vite;
  try {
    if (isDev) {
      vite = await createServer({
        server: { 
          middlewareMode: true, 
          hmr: { 
            port: 24681 
          } 
        },
        appType: 'custom',
      });

      app.use(vite.middlewares);

      app.get('/vue/:file', async (req, res) => {
        const url = `./assets/vue/${req.params.file.split('.')[0]}/app.js`;
        const result = await vite.transformRequest(url);
        res.type('application/javascript').send(result.code);
      });
    }
  } catch (error) {
    console.error('❌ Błąd uruchamiania Vite:', error);
    process.exit(1);
  }

  app.engine('liquid', liquidEngine.express());
  app.set('views', './src/views');
  app.set('view engine', 'liquid');

  app.use(session);
  app.use(sessionMiddleware.loadCartItemsQuantity);

  app.use((req, res, next) => {
    liquidEngine.options.globals = {
      ...liquidEngine.options.globals,
      currentPath: req.path,
      user: req.session?.user,
      isUserAdmin: req.session?.isUserAdmin,
      cartItemsQuantity: req.session?.cartItemsQuantity ?? 0
    };

    next();
  })

  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({extended: false}));
  app.use(express.static(path.join(__dirname, '..', 'public')))
  app.use('/fontawesome', express.static(path.join(__dirname, '..', 'node_modules/@fortawesome/fontawesome-free')));

  app.use(csrf);
  app.use(flashMessageMiddleware);

  app.use('/admin', authorize('admin'), adminRoutes);
  app.use(frontRoutes);
  app.use(authRoutes);

  app.use('/api/shop', shopApiRoutes);

  app.use('/', errorController.get404);

  database.sync({ force: false })
    .catch(err => {
      console.error('Błąd synchronizacji bazy danych:', err);
    });

  app.listen(3100)
})();
const User = require('../models/User');
const CartItem = require('../models/CartItem');

const loadCartItemsQuantity = async (req, res, next) => {
  if (!req.session?.user || req.session?.cartItemsQuantity) {
    return next();
  }

  const user = await User.findByPk(req.session.user.id);
  const cart = await user.getCart({
    include: [{ model: CartItem }]
  })

  if (!cart) {
    return next();
  }
  
  const cartItemsQuantity = cart.toJSON().cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  req.session.cartItemsQuantity = cartItemsQuantity;

  next();
}

module.exports = {
  loadCartItemsQuantity
}
const Product = require('../models/Product');
const User = require('../models/User');
const Cart = require('../models/Cart');
const CartItem = require('../models/CartItem');

exports.getProducts = async (req, res, next) => {
  const products = await Product.findAll();

  return res.render('shop/home', {
    pageTitle: 'Shop',
    products: products.map(product => product.toJSON())
  });
};

exports.getProductDetails = async (req, res, next) => {
  const product = await Product.findByPk(req.params.id);
  
  return res.render('shop/product-page', { 
    product: product.toJSON()
  });
}

exports.getCart = async (req, res, next) => {
  let cart = null;
  let cartItems = req.session?.cartItems;

  if (req.session.user) {
    cart = await Cart.findOne({ where: { userId: req.session.user.id } });
    cartItems = await cart.getCartItems({
      include: [{ model: Product }]
    });

    cart = cart.toJSON();
    cartItems = cartItems.map(cartItem => cartItem.toJSON());
  }

  return res.render('shop/cart', {
    pageTitle: 'Cart',
    cart,
    cartItems
  })
}

exports.getProfile = (req, res, next) => {
  return res.render('shop/user/profile', {
    user: req.session.user
  })
}

exports.addToCart = async (req, res, next) => {
  const userId = req.session?.user?.id;
  const product = await Product.findByPk(req.body.productId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (!userId) {
    let cartItems = req.session?.cartItems;

    if (!cartItems) {
      cartItems = [];
    }
    
    const cartItemIndex = cartItems.findIndex(item => item.productId === product.id);

    if (cartItemIndex !== -1) {
      cartItems[cartItemIndex].quantity++;
    } else {
      cartItems.push({ 
        product: product.toJSON(),
        productId: product.id, 
        price: product.price,
        quantity: 1
      });

      req.session.cartItems = cartItems;
    }

    const cartItemsQuantity = cartItems.reduce((total, item) => {
      return total + item.quantity;
    }, 0);

    return res.status(201).json({ cartItemsQuantity });
  }

  const user = await User.findByPk(userId);
  
  let cart = await user.getCart({
    include: [{ model: CartItem }]
  });
  
  if (!cart) {
    cart = await Cart.create({ userId: userId });
  }

  const cartItems = await cart.getCartItems();

  let cartItemsQuantity = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
  
  const updatedCartItem = cartItems.find(item => item.productId === product.id);

  try {
    if (updatedCartItem) {

      await updatedCartItem.increment('quantity');
    } else {
      await CartItem.create({
        cartId: cart.id,
        productId: product.id, 
        quantity: 1,
        price: product.price,
      });
    }
    cartItemsQuantity++;

    req.session.cartItemsQuantity = cartItemsQuantity;

    res.status(201).json({ cartItemsQuantity });
  } catch(error) {
    console.error(error);
    res.status(500).json({ message: 'An error occurred while adding item to cart: ' + error  });
  }
}


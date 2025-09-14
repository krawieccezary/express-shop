const Product = require('../models/Product');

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

exports.getCart = async (req, res) => {
  return res.render('shop/cart', {
    pageTitle: 'Cart'
  })
}

exports.getProfile = (req, res, next) => {
  return res.render('shop/user/profile', {
    user: req.session.user
  })
}


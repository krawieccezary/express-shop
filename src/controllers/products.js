const fs = require('fs');

const Product = require('../models/Product');

exports.getProducts = (req, res, next) => {
  Product.fetchProducts(products => {
    res.render('shop', {
      pageTitle: 'Shop',
      products
    });
  });
};

exports.getCreateProduct = (req, res, next) => {
  res.render('create-product', {
    pageTitle: 'Create product'
  });
};

exports.postCreateProduct = (req, res, next) => {
  const newProduct = new Product(
    req.body.name,
    req.body.imageUrl,
    req.body.description,
    req.body.price,
  );
  newProduct.save();

  res.redirect('/');
};


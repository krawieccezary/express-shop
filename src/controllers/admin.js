const Product = require('../models/Product');

exports.getDashboard = (req, res, next) => {
  res.render('admin/dashboard', {
    pageTitle: 'Dashboard'
  });
};

exports.getProducts = async (req, res, next) => {
  const products = await Product.findAll();

  return res.render('admin/products', {
    pageTitle: 'Products',
    products: products.map(product => product.toJSON())
  });
};

exports.getAddProduct = (req, res, next) => {
  res.render('admin/product', {
    pageTitle: 'Create product'
  });
};

exports.getEditProduct = async (req, res, next) => {
  const productId = req.params.productId;
  
  if (!productId) {
    return res.redirect('admin/products');
  }

  const product = await Product.findByPk(productId);

  if (!product) {
    return res.redirect('admin/products');
  }

  return res.render('admin/product', {
    product: product.toJSON(),
    pageTitle: 'Edit product'
  })
}

exports.postAddProduct = async (req, res, next) => {
  const newProduct = Product.build({
    name: req.body.name,
    imageUrl: req.body.imageUrl,
    description: req.body.description,
    price: req.body.price
  });
  await newProduct.save();

  return res.redirect('/admin/products');
};

exports.postEditProduct = async (req, res, next) => {
  const product = await Product.findByPk(req.body.productId);

  if (!product) {
    return res.redirect('/admin/products');
  }

  product.set({
    name: req.body.name,
    imageUrl: req.body.imageUrl,
    description: req.body.description,
    price: req.body.price
  });
  
  await product.save();

  return res.redirect('/admin/products');
};

exports.deleteProduct = async (req, res, next) => {
  await Product.destroy({
    where: {
      id: req.params.id,
    },
  });

  return res.redirect('/admin/products');
}


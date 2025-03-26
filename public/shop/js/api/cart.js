import ApiClient from './ApiClient.js';

const addToCart = (productId, quantity = 1) => {
  return ApiClient.post('/cart', { productId, quantity });
};

export {
  addToCart,
};

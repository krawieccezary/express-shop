import ApiClient from './ApiClient.js';

const addToCart = (productId, quantity = 1, csrfToken) => {
  return ApiClient.post('/cart', { productId, quantity }, csrfToken);
};

export {
  addToCart,
};

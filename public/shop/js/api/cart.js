import ApiClient from './ApiClient.js';

const addToCart = (productId, quantity = 1, csrfToken) => {
  return ApiClient.post('/shop/cart', { 
    productId, 
    quantity,
    type: 'increment'
  }, csrfToken);
};

export {
  addToCart,
};

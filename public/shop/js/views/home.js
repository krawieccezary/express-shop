import { addToCart } from '../api/cart.js';
import HeaderCart from '../components/HeaderCart.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product__add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      const quantity = button.dataset.quantity;
      const csrfToken = document.getElementById('csrfToken').value;
      
      addToCart(productId, quantity, csrfToken)
        .then(({ cartItemsQuantity }) => {
          const headerCart = new HeaderCart();
          headerCart.updateCartQuantity(cartItemsQuantity);
        })
        .catch(err => {
          console.error(err);
        });
    });
  });
});
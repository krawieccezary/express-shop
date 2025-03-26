export default class HeaderCart {
  static instance;

  #element;
  #cartQuantityElement;

  constructor(elementId = 'headerCart') {
    if (HeaderCart.instance) {
      return HeaderCart.instance;
    }

    HeaderCart.instance = this;
    this.#element = document.getElementById(elementId);
    this.#cartQuantityElement = document.getElementById('headerCartQuantity');

    return this;
  }

  updateCartQuantity(quantity) {
    this.#cartQuantityElement.textContent = quantity;
  }
}
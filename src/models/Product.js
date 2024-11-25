const fs = require('fs');
const path = require('path');

const uuid = require('uuid');

const productsPath = path.join(path.dirname(require.main.filename), 'data', 'products.json');

module.exports = class Product {
  #id;
  #name;
  #imageUrl;
  #description;
  #price;

  constructor(name, imageUrl, description, price) {
    this.#id = uuid.v4();
    this.#name = name;
    this.#imageUrl = imageUrl;
    this.#description = description;
    this.#price = price;
  }

  save() {
    Product.fetchProducts(products => {
      products.push(this);
      fs.writeFile(productsPath, JSON.stringify(products), (err) => {
        console.log(err);
      });
    });
  }

  static fetchProducts(cb) {
    fs.readFile(productsPath, (err, data) => {
      if (!err) {
        return cb(JSON.parse(data));
      }

      return cb([]);
    })
  }

  toJSON() {
    return {
      id: this.#id,
      name: this.#name,
      imageUrl: this.#imageUrl,
      description: this.#description,
      price: this.#price,
    };
  }
}
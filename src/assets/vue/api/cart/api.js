import { backendApi } from '../backend-api';

const fetchCart = async () => {
  const { data } = await backendApi.get('/shop/cart')

  return data
}

const changeCartItemQuantity = async (productId, quantity) => {

}

export {
  fetchCart,
  changeCartItemQuantity
}

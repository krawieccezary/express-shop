<template>
  <el-table v-if="cartItems" :data="cartItems" style="width: 100%" v-loading="isLoading">
    <el-table-column prop="image">
      <template #default="scope">
        {{ scope.row.imageUrl }}
        <img class="cart__item-image" :src="scope.row.product.imageUrl" />
      </template>
    </el-table-column>
    <el-table-column prop="product.name" label="Name" width="180" />
    <el-table-column prop="price" label="Price" width="180" :formatter="priceFormatter"/>
    <el-table-column prop="quantity" label="Quantity">
      <template #default="scope">
        <el-input 
          v-model.number="scope.row.quantity" 
          size="small" 
          style="width: 50px" 
          type="number"
          :min="1"
          @change="onQuantityChange(scope.row)"
        />
      </template>
    </el-table-column>
    <el-table-column prop="totalPrice" label="Total Price"> 
      <template #default="scope">
        {{ scope.row.price * scope.row.quantity }} PLN
      </template>
    </el-table-column>
    <el-table-column>
      <i class="fa-solid fa-trash"></i>
    </el-table-column>
  </el-table>
  <h1 v-else class="center">No items in cart</h1>
</template>

<script setup>
  import { ref } from 'vue'
  import { fetchCart } from '../../api/cart/api'

  const cartItems = ref([])
  const isLoading = ref(false)

  const priceFormatter = (row, column, cellValue, index) => {
    return `${cellValue} PLN`
  }

  const fetchItems = () => {
    isLoading.value = true
    fetchCart()
      .then(res => {
        cartItems.value = res.cartItems
        isLoading.value = false
      })
      .catch(err => {
        console.log(err)
        isLoading.value = false
      })
  }

  const onQuantityChange = (row) => {
    console.log(row, 'test');
  }

  fetchItems()
</script>

<style lang="scss">
  .el-table {
    th {
      background-color: #000 !important; 
      color: #fff !important;
    }
  }
</style>
<template>
  <section class="view-section active">
    <div class="container">
      <div class="page-header">
        <div class="header-line"></div>
        <h2>Produkty</h2>
        <div class="header-line"></div>
      </div>

      <div class="filter-bar">
        <button
          v-for="filter in filters"
          :key="filter.value"
          class="filter-btn"
          :class="{ active: selectedType === filter.value }"
          @click="setFilter(filter.value)"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="works-grid">
        <product-card
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
        />
      </div>

      <h3 class="section-title" style="margin-top:40px;">Náhľad košíka</h3>
      <data-table 
        :items="cartRows" 
        :columns="columns" 
        @row-click="removeItem"
        @increase-qty="increaseItem"
        @decrease-qty="decreaseItem"
      />
      <p class="detail-price" style="margin-top:10px;">Celkom: €{{ cartTotal }}</p>
      <custom-button v-if="cartRows.length" label="Vyprázdniť košík" width="220px" @click="clearCart" />
    </div>
  </section>
</template>

<script>
import { useShopStore } from '../stores/shop'
import ProductCard from '../components/ProductCard.vue'
import DataTable from '../components/DataTable.vue'
import CustomButton from '../components/CustomButton.vue'

export default {
  name: 'ProductsView',
  components: { ProductCard, DataTable, CustomButton },
  data() {
    return {
      shopStore: useShopStore(),
      selectedType: 'all',
      columns: [
        { key: 'title', label: 'Produkt' },
        { key: 'qty', label: 'Množstvo' },
        { key: 'price', label: 'Cena' }
      ],
      filters: [
        { value: 'all', label: 'Všetky' },
        { value: 'wine', label: 'Víno' },
        { value: 'chocolate', label: 'Čokoláda' },
        { value: 'classic', label: 'Klasické' },
        { value: 'mural', label: 'Nástenná maľba' }
      ]
    }
  },
  computed: {
    filteredProducts() {
      if (this.selectedType === 'all') {
        return this.shopStore.products;
      }
      return this.shopStore.products.filter(item => item.type === this.selectedType);
    },
    cartRows() {
      let rows = this.shopStore.cart;
      return rows;
    },
    cartTotal() {
      let total = this.shopStore.cartTotal;
      let formatted = total.toFixed(2);
      return formatted;
    }
  },
  methods: {
    addToCart(product) {
      this.shopStore.addToCart(product);
    },
    setFilter(value) {
      this.selectedType = value;
    },
    removeItem(row) {
      let id = row.id;
      this.shopStore.removeFromCart(id);
    },
    increaseItem(row) {
      this.shopStore.addToCart(row);
    },
    decreaseItem(row) {
      let id = row.id;
      this.shopStore.decreaseQty(id);
    },
    clearCart() {
      this.shopStore.clearCart();
    }
  }
}
</script>

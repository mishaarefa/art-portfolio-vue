<template>
  <section class="view-section active">
    <div class="container">
      <div class="hero-grid">
        <div>
          <h3 class="hero-subtitle">Exkluzívny výber</h3>
          <h1>
            <span>Objavte Svet</span><br />
            <span>Prémiových</span><br />
            <span class="gold-text">Pôžitkov</span>
          </h1>
          <p class="hero-description">
            Vitajte v našom obchode, kde sa kvalita stretáva s vášňou. Ponúkame vám starostlivo vybrané produkty, ktoré premenia každý okamih na nezabudnuteľný zážitok.
          </p>
          <custom-button label="Zobraziť produkty" @click="goProducts" />
        </div>
        <div class="hero-img-frame">
          <div class="hero-img" :style="{ backgroundImage: `url(${heroImage})` }"></div>
        </div>
      </div>

      <h2 class="section-title">Vybrané diela</h2>
      <div class="works-grid">
        <product-card
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
          @click="goProducts"
        />
      </div>
      <div class="centered-btn-container">
        <custom-button label="Zobraziť všetky produkty" @click="goProducts" />
      </div>
    </div>
  </section>
</template>

<script>
import ProductCard from '../components/ProductCard.vue'
import CustomButton from '../components/CustomButton.vue'
import { useShopStore } from '../stores/shop'

export default {
  name: 'HomeView',
  components: { ProductCard, CustomButton },
  data() {
    return {
      shopStore: useShopStore(),
      heroImage: 'https://images.stockcake.com/public/d/2/e/d2e61468-7c1f-45f4-a3f0-81a802850384/artists-creative-space-stockcake.jpg'
    }
  },
  computed: {
    // featured produkty - prve 3
    featuredProducts() {
      let all_products = this.shopStore.products;
      let result = [];
      // berieme len prve 3
      for(let i=0; i<3; i++){
        if(all_products[i] != undefined){
          result.push(all_products[i]);
        }
      }
      return result;
    }
  },
  methods: {
    addToCart(product) {
      // pridame do kosika
      this.shopStore.addToCart(product);
    },
    goProducts() {
      let url = '/products';
      this.$router.push(url);
    }
  }
}
</script>

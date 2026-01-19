<template>
  <div class="work-card">
    <div class="card-img-wrap">
      <div class="card-img" :style="backgroundStyle"></div>
    </div>
    <div class="card-info">
      <div class="card-category">{{ product.type }}</div>
      <div class="card-title">{{ product.title }}</div>
      <div class="card-price">€{{ product.price }}</div>
      <custom-button label="Pridať do košíka" width="100%" @click="emitAdd" />
    </div>
  </div>
</template>

<script>
import CustomButton from './CustomButton.vue'

export default {
  name: 'ProductCard',
  components: { CustomButton },
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['add-to-cart'],
  computed: {
    // vytvarame style pre background
    backgroundStyle() {
      let img_url = this.product.image;
      let style = {
        backgroundImage: 'url(' + img_url + ')'
      };
      return style;
    }
  },
  methods: {
    emitAdd() {
      // emitujeme event do parenta
      let prod = this.product;
      this.$emit('add-to-cart', prod);
    }
  }
}
</script>

import { defineStore } from 'pinia'

export const useShopStore = defineStore('shop', {
  state: () => ({
    products: [
      {
        id: 1,
        title: 'Portrét vínom',
        type: 'wine',
        price: 120,
        image: 'https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/wine-glass-grapes-and-jug-in-portrait-format-and-an-oil-painting-paul-cullen.jpg',
        description: 'Portrait made with layered wine tones inspired by the original portfolio design.'
      },
      {
        id: 2,
        title: 'Portrét čokoládou',
        type: 'chocolate',
        price: 150,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
        description: 'Deep chocolate textures with gold accents, student-friendly practice data.'
      },
      {
        id: 3,
        title: 'Portrét ceruzkou',
        type: 'classic',
        price: 200,
        image: 'https://images.stockcake.com/public/9/5/f/95f7ccff-ce04-4dd9-b5d9-6afb287a7ba1_large/artistic-portrait-drawing-stockcake.jpg',
        description: 'Classic portrait concept echoing the sample layout.'
      },
      {
        id: 4,
        title: 'Portrét nástennou maľbou',
        type: 'mural',
        price: 300,
        image: 'https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmVuYWlzc2FuY2UlMjBhcnR8ZW58MHx8MHx8fDA%3D',
        description: 'Large-scale mural practice item to show table rendering and cards.'
      }
    ],
    cart: JSON.parse(localStorage.getItem('cart') || '[]')
  }),
  getters: {
    productCount: (state) => state.products.length,
    cartTotal: (state) => {
      return state.cart.reduce((total, item) => total + item.price * item.qty, 0);
    }
  },
  actions: {
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.cart))
    },
    addToCart(product) {
      let found = this.cart.find(item => item.id === product.id);

      if (found) {
        found.qty = found.qty + 1;
      } else {
        this.cart.push({ ...product, qty: 1 });
      }
      this.saveCart();
    },
    removeFromCart(id) {
      this.cart = this.cart.filter(item => item.id !== id);
      this.saveCart();
    },
    decreaseQty(id) {
      let found = this.cart.find(item => item.id === id);
      if (found) {
        if (found.qty > 1) {
          found.qty = found.qty - 1;
        } else {
          this.removeFromCart(id);
        }
        this.saveCart();
      }
    },
    clearCart() {
      this.cart = [];
      this.saveCart();
    }
  }
})


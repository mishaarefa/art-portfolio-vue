import { defineStore } from 'pinia'

// store pre shop
export const useShopStore = defineStore('shop', {
  state: () => ({
    // produkty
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
    // pocita total cenu
    cartTotal: (state) => {
      let total = 0;
      for(let i=0; i < state.cart.length; i++){
        let item=state.cart[i];
        let cena = item.price * item.qty;
        total = total+cena;
      }
      return total;
    }
  },
  actions: {
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.cart))
    },
    addToCart(product) {
      // najdeme ci uz je v kosiku
      let found = null;
      for(let i = 0; i < this.cart.length; i++){
        if(this.cart[i].id === product.id){
          found = this.cart[i];
          break;
        }
      }
      
      if (found != null) {
        // zvysime pocet
        found.qty = found.qty + 1;
      } else {
        // pridame novy item
        let newItem = { ...product, qty: 1 };
        this.cart.push(newItem);
      }
      this.saveCart();
    },
    removeFromCart(id) {
      // filtrujeme cart
      let newCart = [];
      for(let i=0; i<this.cart.length; i++){
         if(this.cart[i].id !== id){
            newCart.push(this.cart[i]);
         }
      }
      this.cart = newCart;
      this.saveCart();
    },
    clearCart() {
      this.cart = [];
      this.saveCart();
    }
  }
})


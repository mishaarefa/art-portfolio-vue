<template>
  <div class="app-wrapper">
    <header>
      <div class="container">
       <div class="header-flex-centered">
         <div class="signature-logo" @click="goHome">Premium Svet</div>

          <nav class="nav-menu" :class="{ active: isMenuOpen }">
            <router-link
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              class="nav-link"
              :class="{ active: $route.path === link.path }"
              @click="closeMenu"
            >
              {{ link.label }}
            </router-link>
          </nav>
          <button class="burger-btn" :class="{ active: isMenuOpen }" @click="toggleMenu" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <main class="view-section active">
      <router-view />
    </main>

    <footer>
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="footer-signature">Premium Svet</div>
            <p class="footer-about-text">Nadčasové umenie. Jednoduché cvičenie vo Vue v štýle portfólia.</p>
          </div>
          <div class="footer-col">
            <h4>Navigácia</h4>
            <router-link v-for="link in navLinks" :key="link.path" :to="link.path">{{ link.label }}</router-link>
          </div>
          <div class="footer-col">
            <h4>Kontakt</h4>
            <a href="tel:+000000000">+0 (000) 000-00-00</a>
            <a href="mailto:mail@gmail.com">mail@gmail.com</a>
          </div>
          <div class="footer-col">
           <h4>Sociálne siete</h4>
           <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">Telegram</a>
          </div>
        </div>
        <div class="footer-bottom">© 2025 Portfólio umelca. Demo projekt.</div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      isMenuOpen: false,
      // links pre navigaciu
      navLinks: [
        { path: '/', label: 'Domov' },
        { path: '/about', label: 'O nás' },
        { path: '/products', label: 'Produkty' },
        { path: '/contact', label: 'Kontakt' }
      ]
    };
  },
  methods: {
    toggleMenu() {
      // prepneme menu
      let currentState = this.isMenuOpen;
      if(currentState == true){
        this.isMenuOpen = false;
      } else {
         this.isMenuOpen = true;
      }
    },
    closeMenu() {
      this.isMenuOpen = false;
    },
   goHome() {
      let path = '/';
      this.$router.push(path);
      this.closeMenu();
    }
  },
  mounted() {
    // ked sa zmeni route tak zatvorime menu
    this.$router.afterEach(() => {
      this.closeMenu();
      window.scrollTo(0, 0);
    });
  }
};
</script>

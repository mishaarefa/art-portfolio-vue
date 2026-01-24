<template>
  <section class="view-section active">
    <div class="container">
      <div class="page-header">
        <div class="header-line"></div>
        <h2>Kontakt</h2>
        <div class="header-line"></div>
      </div>

      <div class="contacts-layout">
        <div class="contacts-text">
          <h3 class="gold-text">Ozvite sa</h3>
          <p class="contacts-sub">Máte otázku alebo špeciálne želanie? Neváhajte nás kontaktovať! Sme tu pre vás.</p>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label>Meno</label>
              <input v-model="form.name" type="text" placeholder="Vaše meno" required />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="form.email" type="email" placeholder="you@example.com" required />
            </div>
            <div class="form-group">
              <label>Správa</label>
              <textarea v-model="form.message" placeholder="Ako vám môžeme pomôcť?" rows="4" required></textarea>
            </div>
            <custom-button label="Odoslať" type="submit" width="180px" />
          </form>
          <p v-if="submitted" class="detail-note-text form-success-spacing">Ďakujeme za vašu správu! Ozveme sa vám čo najskôr.</p>
        </div>
        <div class="contact-image-container"></div>
      </div>
    </div>
  </section>
</template>

<script>
import CustomButton from '../components/CustomButton.vue'

export default {
  name: 'ContactView',
  components: { CustomButton },
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      },
      submitted: false
    }
  },
  methods: {
    handleSubmit() {
      this.submitted = true;
    }
  }
}
</script>

<style scoped>
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.form-group label {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.form-group input,
.form-group textarea {
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(197, 157, 95, 0.3);
  color: var(--text-main);
  outline: none;
  font-family: inherit;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--gold-rich);
}
</style>

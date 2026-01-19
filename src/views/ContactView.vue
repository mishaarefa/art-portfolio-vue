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
            <form-input
              label="Meno"
              v-model="form.name"
              placeholder="Vaše meno"
              required
            />
            <form-input
              label="Email"
              type="email"
              v-model="form.email"
              placeholder="you@example.com"
              required
            />
            <form-input
              as="textarea"
              label="Správa"
              v-model="form.message"
              placeholder="Ako vám môžeme pomôcť?"
              required
            />
            <custom-button label="Odoslať" type="submit" width="180px" />
          </form>
          <p v-if="submitted" class="detail-note-text" style="margin-top:12px;">Ďakujeme za vašu správu! Ozveme sa vám čo najskôr.</p>
        </div>
        <div class="contact-image-container" style="width: 100%; height: 450px;
         background: url('https://img.freepik.com/free-photo/background-college-notebook-worn-brown_1112-1008.jpg?semt=ais_hybrid&w=740&q=80') no-repeat center/cover; box-shadow: 0 20px 50px rgba(0,0,0,0.5); border-radius: 8px;"></div>
      </div>
    </div>
  </section>
</template>

<script>
import FormInput from '../components/FormInput.vue'
import CustomButton from '../components/CustomButton.vue'

export default {
  name: 'ContactView',
  components: { FormInput, CustomButton },
  data() {
    return {
      // data formulara
      form: {
        name: '',
        email: '',
        message: ''
      },
      submitted: false
    }
  },
  computed: {
    isValid() {
      // kontrolujeme ci su vsetky polia vyplnene
      let name_ok = false;
      let email_ok = false;
      let msg_ok = false;
      
      if(this.form.name != '' && this.form.name != null){
        name_ok = true;
      }
      if(this.form.email != '' && this.form.email != null){
         email_ok = true;
      }
      if(this.form.message != '' && this.form.message != null){
        msg_ok = true;
      }
      
      if(name_ok && email_ok && msg_ok){
        return true;
      } else {
        return false;
      }
    }
  },
  methods: {
    handleSubmit() {
      // odosielame formular
      let valid = this.isValid;
      if (valid == false) {
        this.submitted = false;
        return;
      }
      this.submitted = true;
    }
  }
}
</script>

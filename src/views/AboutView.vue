<template>
  <section class="view-section active">
    <div class="container">
      <div class="page-header">
        <div class="header-line"></div>
        <h2>O nás</h2>
        <div class="header-line"></div>
      </div>

      <div class="about-section">
        <div class="about-visual">
          <div class="seal-badge seal-badge-img">
          </div>
        </div>
        <div class="about-text">
          <h3>Náš Príbeh: Vášeň pre Kvalitu</h3>
          <p>Vznikli sme z jednoduchej myšlienky: prinášať ľuďom tie najlepšie produkty z celého sveta. Každý kúsok v našom sortimente je starostlivo vybraný a testovaný, aby sme zaručili, že k vám domov dorazí len to, čo spĺňa naše najvyššie štandardy.</p>
          <p>Naša cesta je dláždená láskou k detailom a neustálym hľadaním dokonalosti.</p>
        </div>
      </div>

      <div class="about-section">
        <div class="about-text">
          <h3>Naše Hodnoty</h3>
          <list-item v-for="item in highlights" :key="item.title" :item="item" />
        </div>
        <div class="about-visual">
          <div class="about-visual-image"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import ListItem from '../components/ListItem.vue'

export default {
  name: 'AboutView',
  components: { ListItem },
  data() {
    return {
      highlights: [
        { title: 'Kvalita bez kompromisov', subtitle: 'Hľadáme pre vás to najlepšie.' },
        { title: 'Spokojnosť zákazníka', subtitle: 'Vaša radosť je naším cieľom.' },
        { title: 'Udržateľnosť a Pôvod', subtitle: 'Dbáme na etický a férový prístup.' }
      ]
    }
  }
}
</script>

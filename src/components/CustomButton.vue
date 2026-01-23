<template>
  <button
    :type="type"
    class="btn-gold"
    :style="buttonStyle"
    @click="handleClick"
  >
    {{ label }}
  </button>
</template>

<script>
export default {
  name: 'CustomButton',
  props: {
    label: {
      type: String,
      default: 'Button'
    },
    type: {
      type: String,
      default: 'button'
    },
    width: {
      type: String,
      default: ''
    }
  },
  emits: ['click'],
  data() {
    return {
      isMounted: false
    }
  },
  computed: {
    buttonStyle() {
      let style = {};
      if(this.width != '' && this.width != null){
        style.width = this.width;
      }
      return style;
    }
  },
  methods: {
    handleClick(event) {
      this.$emit('click', event);
    }
  },
  mounted() {
    this.isMounted = true;
  }
}
</script>

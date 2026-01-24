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
  computed: {
    buttonStyle() {
      return this.width ? { width: this.width } : {};
    }
  },
  methods: {
    handleClick(event) {
      this.$emit('click', event);
    }
  }
}
</script>

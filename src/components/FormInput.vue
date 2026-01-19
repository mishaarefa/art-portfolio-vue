<template>
  <label class="form-control" :for="inputId">
    <span class="form-label">{{ label }}</span>
    <input
      v-if="as === 'input'"
      :id="inputId"
      v-model="localValue"
      :type="type"
      class="form-field"
      :placeholder="placeholder"
      :required="required"
      @input="handleInput"
      @blur="handleBlur"
    />
    <textarea
      v-if="as === 'textarea'"
      :id="inputId"
      v-model="localValue"
      class="form-field"
      :placeholder="placeholder"
      :required="required"
      :rows="rows"
      @input="handleInput"
      @blur="handleBlur"
    ></textarea>
  </label>
</template>

<script>
export default {
  name: 'FormInput',
  props: {
    as: {
      type: String,
      default: 'input'
    },
    label: {
      type: String,
      default: 'Label'
    },
    modelValue: {
      type: [String, Number],
      default: ''
    },
    type: {
      type: String,
      default: 'text'
    },
    placeholder: {
      type: String,
      default: ''
    },
    required: {
      type: Boolean,
      default: false
    },
    rows: {
      type: Number,
      default: 4
    }
  },
  emits: ['update:modelValue', 'blur'],
  data() {
    return {
      localValue: this.modelValue,
      // nahodne id pre input
      uid: Math.random().toString(16).slice(2)
    }
  },
  computed: {
    inputId() {
      let id = 'input-' + this.uid;
      return id;
    }
  },
  methods: {
    handleInput(event) {
      let target = event.target;
      let val = target.value;
      this.localValue = val;
      // emitujeme novu hodnotu
      this.$emit('update:modelValue', this.localValue);

      // auto resize pre textarea
      if (this.as === 'textarea') {
        target.style.height = 'auto';
        let h = target.scrollHeight;
        target.style.height = h + 'px';
      }
    },
    handleBlur() {
      this.$emit('blur', this.localValue);
    }
  }
}
</script>

<style scoped>
.form-control {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--text-main);
  margin-bottom: 14px;
}

.form-label {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.form-field {
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(197, 157, 95, 0.3);
  color: var(--text-main);
  outline: none;
  font-family: inherit;
  overflow: hidden;
}

.form-field:focus {
  border-color: var(--gold-rich);
}
</style>

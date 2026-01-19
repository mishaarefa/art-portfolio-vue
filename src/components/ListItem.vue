<template>
  <div class="list-item">
    <div class="dot"></div>
    <div class="list-copy">
      <div class="list-title">{{ item.title }}</div>
      <div class="list-sub" v-if="item.subtitle">{{ item.subtitle }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ListItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      mountedAt: null
    }
  },
  computed: {
    // ci je komponent ready
    isReady() {
      if(this.mountedAt != null){
        return true;
      }
      return false;
    }
  },
  mounted() {
    // ulozime timestamp
    let time = Date.now();
    this.mountedAt = time;
  }
}
</script>

<style scoped>
.list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(197, 157, 95, 0.2);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--gold-rich);
  box-shadow: 0 0 10px rgba(197, 157, 95, 0.6);
}

.list-title {
  font-weight: 600;
}

.list-sub {
  color: var(--text-muted);
  font-size: 0.85rem;
}
</style>

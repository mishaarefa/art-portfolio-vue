<template>
  <div class="table-wrap" v-if="safeItems.length">
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in safeItems" :key="row.id">
          <td v-for="column in columns" :key="column.key">
            <span v-if="column.key !== 'qty'">{{ row[column.key] }}</span>
            <div v-else class="qty-controls">
              <button class="qty-btn" @click="$emit('decrease-qty', row)">-</button>
              <span class="qty-value">{{ row.qty }}</span>
              <button class="qty-btn" @click="$emit('increase-qty', row)">+</button>
            </div>
          </td>
          <td>
            <button class="remove-btn" @click="$emit('row-click', row)">×</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p v-else class="empty">No data to show yet.</p>
</template>

<script>
export default {
  name: 'DataTable',
  props: {
    items: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      default: () => []
    }
  },
  emits: ['row-click', 'increase-qty', 'decrease-qty'],
  data() {
    return {
      mountedAt: null
    }
  },
  computed: {
    safeItems() {
      let items = this.items;
      let isArr = Array.isArray(items);
      if(isArr == true){
        return items;
      } else {
        return [];
      }
    }
  },
  mounted() {
    let now = new Date();
    this.mountedAt = now;
  }
}
</script>

<style scoped>
.table-wrap {
  overflow-x: auto;
  border: 1px solid rgba(197, 157, 95, 0.2);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--text-main);
}

th, td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid rgba(197, 157, 95, 0.15);
}

th {
  background: rgba(197, 157, 95, 0.08);
  color: var(--gold-pale);
  font-weight: 600;
}

tr:hover td {
  background: rgba(197, 157, 95, 0.05);
}

.empty {
  color: var(--text-muted);
  padding: 12px 0;
}

.qty-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: 1px solid rgba(197, 157, 95, 0.3);
  background: rgba(197, 157, 95, 0.05);
  color: var(--gold-pale);
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s;
}

.qty-btn:hover {
  background: rgba(197, 157, 95, 0.15);
  border-color: var(--gold-rich);
}

.qty-value {
  min-width: 30px;
  text-align: center;
}

.remove-btn {
  width: 28px;
  height: 28px;
  border: 1px solid rgba(197, 157, 95, 0.3);
  background: rgba(197, 157, 95, 0.05);
  color: #ff6b6b;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.2s;
}

.remove-btn:hover {
  background: rgba(255, 107, 107, 0.1);
  border-color: #ff6b6b;
}

</style>

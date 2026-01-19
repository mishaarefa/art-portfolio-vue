<template>
  <div class="table-wrap" v-if="safeItems.length">
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in safeItems" :key="row.id" @click="handleRow(row)">
          <td v-for="column in columns" :key="column.key">
            {{ row[column.key] }}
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
  emits: ['row-click'],
  data() {
    return {
      mountedAt: null
    }
  },
  computed: {
    // bezpecne items - kontrola ci je array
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
  methods: {
    handleRow(row) {
      // kliknutie na riadok
      this.$emit('row-click', row);
    }
  },
  mounted() {
    // ulozime cas mounted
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
</style>

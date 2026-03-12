<template>
  <section class="finance-page">
    <transition name="fade-slide">
      <h1 v-if="showTitle" class="title">{{ title }}</h1>
    </transition>

    <table class="finance-table">
      <thead>
        <tr>
          <th>Despesa</th>
          <th>Devendo</th>
          <th>Vencimento</th>
          <th>Status</th>
          <th>Faltando</th>
          <th>Pago</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in expenses" :key="index">
          <td>{{ item.nome }}</td>
          <td>{{ item.devendo }}</td>
          <td>{{ item.vencimento }}</td>
          <td :class="['status', { 'status-ok': item.status === 'OK' }]">
            {{ item.status }}
          </td>
          <td>{{ item.faltando }}</td>
          <td>{{ item.pago }}</td>
        </tr>
      </tbody>
      <!-- <tfoot>
        <tr>
          <td colspan="2">Total Devido</td>
          <td>{{ total }}</td>
          <td colspan="2">Total Faltante</td>
          <td>{{ total }}</td>
        </tr>
      </tfoot> -->
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
defineProps({
  title: String,
  expenses: Array,
  total: String,
});

const showTitle = ref(false);

onMounted(() => {
  setTimeout(() => {
    showTitle.value = true;
  }, 100);
});
</script>

<style scoped>
.finance-page {
  background: #fff;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 12px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.08);
  min-width: 750px;
  max-width: 400px;
  flex: 1;
}

.title {
  text-align: center;
  font-size: 1.2em;
  background-color: #76b947;
  color: white;
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 10px;
}

.finance-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9em;
}

th {
  background-color: #f0f0f0;
}

td,
th {
  padding: 8px;
  border: 1px solid #ccc;
  text-align: center;
}

tfoot {
  background-color: #444;
  color: white;
  font-weight: bold;
}
</style>

<template>
  <div class="finance-page">
    <!-- Header -->
    <header class="finance-header">
      <div class="month-selector">
        <button @click="prevMonth">‹</button>
        <span>{{ formattedDate }}</span>
        <button @click="nextMonth">›</button>
      </div>
    </header>

    <!-- Cards -->
    <section class="finance-actions">
      <div class="action-card" @click="openModal('gain')">Cadastrar Ganho</div>

      <div class="action-card" @click="openModal('debt')">Cadastrar Dívida</div>
    </section>

    <!-- Lista -->
    <section class="finance-list">
      <h3>Registros</h3>
      <ul>
        <li v-for="(item, i) in items" :key="i">
          {{ item.type }} — R$ {{ item.value }} — {{ item.desc }}
        </li>
      </ul>
    </section>

    <!-- Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h3>{{ modalType === "gain" ? "Novo Ganho" : "Nova Dívida" }}</h3>

        <input v-model="form.value" type="number" placeholder="Valor" />
        <input v-model="form.desc" type="text" placeholder="Descrição" />

        <div class="modal-actions">
          <button @click="closeModal">Cancelar</button>
          <button @click="saveItem">Salvar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// Controle de data
const currentDate = ref(new Date());
const formattedDate = computed(() =>
  currentDate.value.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  })
);

function nextMonth() {
  currentDate.value = new Date(
    currentDate.value.setMonth(currentDate.value.getMonth() + 1)
  );
}
function prevMonth() {
  currentDate.value = new Date(
    currentDate.value.setMonth(currentDate.value.getMonth() - 1)
  );
}

// Modal
const showModal = ref(false);
const modalType = ref("");
const form = ref({ value: "", desc: "" });

function openModal(type) {
  modalType.value = type;
  showModal.value = true;
}

function closeModal() {
  form.value = { value: "", desc: "" };
  showModal.value = false;
}

// Lista
const items = ref([]);

function saveItem() {
  if (!form.value.value || !form.value.desc) return;

  items.value.push({
    type: modalType.value === "gain" ? "Ganho" : "Dívida",
    value: form.value.value,
    desc: form.value.desc,
  });

  closeModal();
}
</script>

<style scoped>
.finance-page {
  padding: 30px;
  color: white;
}

.finance-header {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.month-selector {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 22px;
  font-weight: 600;
}

.action-card {
  background: #3f3f3f;
  padding: 25px;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.2s;
}
.action-card:hover {
  background: #575757;
}

.finance-actions {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.finance-list ul {
  list-style: none;
  padding: 0;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: #222;
  padding: 25px;
  border-radius: 12px;
  width: 300px;
}

.modal input {
  width: 100%;
  margin: 10px 0;
  padding: 10px;
  border: 0;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}
</style>

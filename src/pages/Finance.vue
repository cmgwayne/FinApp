<template>
  <div class="finance-wrapper">
    <!-- Botão de Filtro -->
    <div class="filter-button-wrapper">
      <button class="filter-button" @click="showModal = true">Filtrar</button>
    </div>

    <!-- Modal de Filtro -->
    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h3>Filtrar por Ano e Mês</h3>

        <label for="ano">Ano:</label>
        <select v-model="filtroAno">
          <option v-for="ano in anosDisponiveis" :key="ano" :value="ano">
            {{ ano }}
          </option>
        </select>

        <label>Mês(es):</label>
        <div class="checkbox-group">
          <label v-for="mes in mesesDisponiveisDoAno" :key="mes">
            <input
              type="checkbox"
              :value="mes"
              v-model="filtroMesesSelecionados"
            />
            {{ mes }}
          </label>
        </div>

        <div class="modal-buttons">
          <button @click="aplicarFiltro">Aplicar</button>
          <button @click="fecharModal">Cancelar</button>
        </div>
      </div>
    </div>

    <!-- Tabelas Renderizadas -->
    <div class="grid-container">
      <ExpenseTable
        v-for="mes in despesasFiltradas"
        :key="mes.titulo"
        :title="mes.titulo"
        :expenses="mes.itens"
        :total="mes.total"
      />
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from "vue";
import ExpenseTable from "/src/component/ExpenseTable.vue";
import { despesasData } from "/src/data/Expenses.js";

const showModal = ref(false);
const filtroAno = ref(null);
const filtroMesesSelecionados = ref([]);

const despesasReativas = reactive(despesasData);

const anosDisponiveis = despesasReativas.map((d) => d.ano);

const mesesDisponiveisDoAno = computed(() => {
  const anoObj = despesasReativas.find((d) => d.ano === filtroAno.value);
  return anoObj ? Object.keys(anoObj.meses) : [];
});

const despesasFiltradas = ref([]);

// Fecha modal sem aplicar filtro
function fecharModal() {
  showModal.value = false;
}

// Aplica o filtro (usado pelo botão ou ao iniciar sem seleção)
function aplicarFiltro() {
  const anoSelecionado = filtroAno.value;
  const mesesSelecionados = [...filtroMesesSelecionados.value];

  const anoObj = despesasReativas.find((d) => d.ano === anoSelecionado);
  if (!anoObj) return;

  const mesesParaExibir = mesesSelecionados.length
    ? mesesSelecionados
    : Object.keys(anoObj.meses);

  despesasFiltradas.value = mesesParaExibir.map((mes) => ({
    titulo: `Despesas de ${mes} ${anoSelecionado}`,
    itens: anoObj.meses[mes] || [],
    total: calcularTotal(anoObj.meses[mes] || []),
  }));

  showModal.value = false;
}

function calcularTotal(lista) {
  const total = lista.reduce((acc, item) => {
    const pago = parseFloat(item.pago.replace("R$", "").replace(",", "."));
    return acc + pago;
  }, 0);
  return `R$ ${total.toFixed(2).replace(".", ",")}`;
}

// Inicializa com primeiro ano e todos os meses
onMounted(() => {
  filtroAno.value = anosDisponiveis[0];
  aplicarFiltro();
});
</script>

<style scoped>
.finance-wrapper {
  padding: 20px;
}

.filter-button-wrapper {
  text-align: right;
  margin-bottom: 10px;
}

.filter-button {
  padding: 8px 16px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.grid-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 20px;
  border-radius: 8px;
  width: 300px;
}

.modal select {
  width: 100%;
  margin-bottom: 10px;
}

.checkbox-group {
  max-height: 150px;
  overflow-y: auto;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 6px;
}

.checkbox-group label {
  display: block;
  margin-bottom: 5px;
}

.modal-buttons {
  display: flex;
  justify-content: space-between;
}
</style>

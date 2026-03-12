<template>
  <div class="login-page">
    <!-- Tela de login -->
    <template v-if="!isLogged">
      <div class="login-form">
        <LoginForm @success="handleLoginSuccess" />
      </div>

      <div class="login-ilustrantion">
        <LoginIllustration />
      </div>
    </template>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import LoginForm from "./LoginForm.vue";
import LoginIllustration from "./LoginIllustration.vue";

const router = useRouter();

function handleLoginSuccess() {
  // Redireciona para a página financeira após login bem-sucedido
  router.push("/finance");
}
</script>

<style scoped>
.login-page {
  display: grid;
  height: 100vh;
  width: 100vw;
  grid-template-columns: 15% 1fr 1fr 15%;
  grid-template-rows: 15% minmax(550px, 1fr) 15%;
  gap: 20px;
}
.login-form {
  display: flex;
  justify-content: center;
  align-items: center;
  grid-row: 2 / 3;
  grid-column: 3 / 4;
}
.login-ilustrantion {
  display: flex;
  justify-content: center;
  align-items: center;
  grid-row: 2 / 3;
  grid-column: 2 / 3;
}

@media (max-width: 900px) {
  .login-page {
    grid-template-columns: 10% 1fr 10%;
    grid-template-rows: 10% minmax(600px, 1fr) 10%;
  }
  .login-form {
    grid-column: 2 / 3;
    grid-row: 2 / 3;
  }
  .login-ilustrantion {
    display: none;
  }
}

@media (max-width: 600px) {
  .login-page {
    grid-template-columns: 5% 1fr 5%;
    grid-template-rows: 5% minmax(600px, 1fr) 5%;
  }
}
</style>

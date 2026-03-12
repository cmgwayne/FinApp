<template>
  <div class="login-form">
    <h1 class="logo">FinApp.</h1>
    <div class="tabs">
      <span class="active" v-if="!showRegister" @click="showRegister = false"
        >Conecte-se</span
      >
      <span class="inactive" @click="showRegister = true">Inscrever-se</span>
    </div>

    Login form
    <form v-if="!showRegister" @submit.prevent="handleLogin">
      <input
        type="email"
        v-model="email"
        placeholder="example@email.com"
        required
      />
      <input
        type="password"
        v-model="password"
        placeholder="Password"
        required
      />
      <div class="forgot"><a href="#"> Esqueceu sua senha?</a></div>
      <button class="login-btn" type="submit">Conecte-se</button>
    </form>

    Modal Register form via BaseModal
    <BaseModal v-model:visible="showRegister">
      <h2>Crie sua conta</h2>
      <form @submit.prevent="handleRegister">
        <input
          type="email"
          v-model="registerEmail"
          placeholder="example@email.com"
          required
          pattern="^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
          title="Digite um email válido"
        />
        <input
          type="password"
          v-model="registerPassword"
          placeholder="Senha (mínimo 8 caracteres)"
          required
          minlength="8"
          title="A senha deve ter no mínimo 8 caracteres"
        />
        <button class="login-btn" type="submit">Inscrever-se</button>
        <button type="button" class="cancel-btn" @click="showRegister = false">
          Cancelar
        </button>
      </form>
    </BaseModal>

    <SocialLogin />
  </div>
</template>

<script setup>
import { ref } from "vue";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import SocialLogin from "./SocialLogin.vue";
import BaseModal from "../Base/BaseModal.vue";

const auth = getAuth();

const email = ref("");
const password = ref("");
const showRegister = ref(false);

const registerEmail = ref("");
const registerPassword = ref("");

// Login
function handleLogin() {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      alert(`Bem-vindo, ${userCredential.user.email}`);
      // Atualize a UI ou redirecione
    })
    .catch((error) => {
      alert("Erro no login: " + error.message);
    });
}

// Cadastro
function handleRegister() {
  if (registerPassword.value.length < 8) {
    alert("A senha precisa ter pelo menos 8 caracteres.");
    return;
  }

  createUserWithEmailAndPassword(
    auth,
    registerEmail.value,
    registerPassword.value
  )
    .then((userCredential) => {
      alert(`Usuário criado: ${userCredential.user.email}`);
      showRegister.value = false;
      // Limpar campos
      registerEmail.value = "";
      registerPassword.value = "";
    })
    .catch((error) => {
      alert("Erro no cadastro: " + error.message);
    });
}
</script>

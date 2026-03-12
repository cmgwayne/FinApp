<template>
  <button class="google-btn" @click="loginWithGoogle">
    <img
      src="https://www.svgrepo.com/show/355037/google.svg"
      width="20"
      style="vertical-align: middle; margin-right: 8px"
    />
    Fazer Login com o Google
  </button>
</template>

<script setup>
import { auth } from "../../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "vue-router";

const router = useRouter();
const emit = defineEmits(["success"]);

async function loginWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    // Emitir sucesso para o componente pai
    emit("success");

    // Redirecionar para a página financeira
    router.push("/finance");
  } catch (err) {
    console.error("Erro ao logar com Google:", err);
    // Você pode implementar um sistema de notificações aqui em vez de alert
  }
}
</script>

<style scoped>
.google-btn {
  margin-top: 10px;
  width: 100%;
  height: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff;
  color: hsl(220 9% 35%);
  border: 1px solid rgba(22, 21, 21, 0.12);
  font-weight: bold;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s;
}
.google-btn:hover {
  background: #ecf4fc;
}
</style>

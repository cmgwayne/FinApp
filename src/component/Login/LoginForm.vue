<template>
  <div class="login-card">
    <div class="header">
      <div class="header-tabs">
        <div class="login-tab">
          <button class="btn-header" @click="register = true">ENTRAR</button>
        </div>
        <div class="register-tab">
          <button class="btn-header" @click="register = false">
            CADASTRAR
          </button>
        </div>
      </div>
    </div>
    <div class="content-login" style="background-color: white" v-if="register">
      <div class="login-google">
        <div class="google">
          <SocialLogin @success="emit('success')" />
        </div>
        <p class="divider-or">ou</p>
      </div>
      <div class="field">
        <input
          id="email"
          type="email"
          class="field-input"
          :class="{ error: emailError }"
          v-model="email"
          placeholder=" "
          @blur="validateEmailField"
        />
        <label for="email" class="field-label" :class="{ error: emailError }"
          >Seu email</label
        >
        <span v-if="emailError" class="error-message">{{
          emailErrorMessage
        }}</span>
      </div>
      <div class="field">
        <input
          id="password"
          type="password"
          class="field-input"
          :class="{ error: passwordError }"
          v-model="password"
          placeholder=" "
          @blur="validatePasswordField"
        />
        <label
          for="password"
          class="field-label"
          :class="{ error: passwordError }"
          >Senha</label
        >
        <span v-if="passwordError" class="error-message">{{
          passwordErrorMessage
        }}</span>
      </div>
      <div class="actions">
        <div class="action-btn">
          <button type="button" class="pill-btn" @click="handleLogin">
            ENTRAR
          </button>
        </div>
        <div class="forgot">
          <button type="button" class="forgot-link">Esqueceu sua senha?</button>
        </div>
      </div>
    </div>
    <div
      class="content-register"
      style="background-color: white"
      v-if="!register"
    >
      <div class="field">
        <input
          id="name"
          type="text"
          class="field-input"
          :class="{ error: nameError }"
          v-model="name"
          placeholder=" "
          @blur="validateNameField"
        />
        <label for="name" class="field-label" :class="{ error: nameError }"
          >Seu nome</label
        >
        <span v-if="nameError" class="error-message">Nome é obrigatório</span>
      </div>
      <div class="field">
        <input
          id="register-email"
          type="email"
          class="field-input"
          :class="{ error: registerEmailError }"
          v-model="registerEmail"
          placeholder=" "
          @blur="validateRegisterEmailField"
        />
        <label
          for="register-email"
          class="field-label"
          :class="{ error: registerEmailError }"
          >Seu email</label
        >
        <span v-if="registerEmailError" class="error-message"
          >Email inválido</span
        >
      </div>
      <div class="field">
        <input
          id="register-password"
          type="password"
          class="field-input"
          :class="{ error: registerPasswordError }"
          v-model="registerPassword"
          placeholder=" "
          @blur="validateRegisterPasswordField"
        />
        <label
          for="register-password"
          class="field-label"
          :class="{ error: registerPasswordError }"
          >Senha</label
        >
        <span v-if="registerPasswordError" class="error-message">{{
          registerPasswordErrorMessage
        }}</span>
      </div>
      <div class="field">
        <input
          id="confirm-password"
          type="password"
          class="field-input"
          :class="{ error: confirmPasswordError }"
          v-model="confirmPassword"
          placeholder=" "
          @blur="validateConfirmPasswordField"
        />
        <label
          for="confirm-password"
          class="field-label"
          :class="{ error: confirmPasswordError }"
          >Confirmar senha</label
        >
        <span v-if="confirmPasswordError" class="error-message">
          As senhas não coincidem
        </span>
      </div>
      <div class="actions">
        <div class="action-btn">
          <button
            type="button"
            class="pill-btn"
            @click="handleRegister"
            :disabled="!isRegisterFormValid"
          >
            CADASTRAR
          </button>
        </div>
      </div>
    </div>
    <div class="footer">
      <!-- <div>
        Ao continuar, estou de acordo com os Termos de Uso e Aviso de
        Privacidade do Mobills.
      </div>
      <div>
        This site is protected by reCAPTCHA and the Google Privacy Policy and
        Terms of Service apply.
      </div> -->
    </div>
  </div>
</template>

<script setup>
import SocialLogin from "./SocialLogin.vue";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const emit = defineEmits(["success"]);

const email = ref("");
const password = ref("");
const register = ref(true);

const emailError = ref(false);
const passwordError = ref(false);

// Mensagens de erro para feedback
const emailErrorMessage = ref("");
const passwordErrorMessage = ref("");

// Variáveis para o formulário de registro
const name = ref("");
const registerEmail = ref("");
const registerPassword = ref("");
const confirmPassword = ref("");

const nameError = ref(false);
const registerEmailError = ref(false);
const registerPasswordError = ref(false);
const registerPasswordErrorMessage = ref("");
const confirmPasswordError = ref(false);

// Computada para verificar se o formulário está válido
const isRegisterFormValid = computed(() => {
  if (!name.value.trim()) return false;
  if (!registerEmail.value.trim()) return false;
  if (!validateEmail(registerEmail.value)) return false;

  const passwordValidation = validatePassword(registerPassword.value);
  if (!passwordValidation.isValid) return false;

  if (!confirmPassword.value) return false;
  if (confirmPassword.value !== registerPassword.value) return false;

  return true;
});

// simulação do backend
async function fakeAuth(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true }); // por enquanto sempre retorna true
    }, 800);
  });
}

// Validação de email
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validação de senha
function validatePassword(password) {
  if (!password) {
    return { isValid: false };
  }
  if (password.length < 8) {
    return {
      isValid: false,
      message: "Senha deve ter pelo menos 8 caracteres",
    };
  }
  if (!/(?=.*[a-z])/.test(password)) {
    return {
      isValid: false,
      message: "Senha deve ter pelo menos uma letra minúscula",
    };
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    return {
      isValid: false,
      message: "Senha deve ter pelo menos uma letra maiúscula",
    };
  }
  if (!/(?=.*\d)/.test(password)) {
    return { isValid: false, message: "Senha deve ter pelo menos um número" };
  }
  if (!/(?=.*[@$!%*?&])/.test(password)) {
    return {
      isValid: false,
      message: "Senha deve ter pelo menos um caractere especial (@$!%?&)",
    };
  }
  return { isValid: true };
}

async function handleLogin() {
  // Resetar erros
  emailError.value = false;
  passwordError.value = false;

  // Validar email
  if (!email.value) {
    emailError.value = true;
    return;
  }
  if (!validateEmail(email.value)) {
    emailError.value = true;
    return;
  }

  // Validar senha
  const passwordValidation = validatePassword(password.value);
  if (!passwordValidation.isValid) {
    passwordError.value = true;
    return;
  }

  // Tentar autenticação
  const response = await fakeAuth(email.value, password.value);

  if (response.success) {
    emit("success");
    router.push("/finance");
  }
}

// Validação em tempo real (opcional - pode ser removida se quiser só no submit)
function validateEmailField() {
  if (!email.value) {
    emailError.value = false;
    return;
  }
  if (!validateEmail(email.value)) {
    emailError.value = true;
  } else {
    emailError.value = false;
  }
}

function validatePasswordField() {
  if (!password.value) {
    passwordError.value = false;
    passwordErrorMessage.value = "";
    return;
  }
  const passwordValidation = validatePassword(password.value);
  if (!passwordValidation.isValid) {
    passwordError.value = true;
  } else {
    passwordError.value = false;
    passwordErrorMessage.value = "";
  }
}

// Funções de validação do registro
function validateNameField() {
  if (!name.value.trim()) {
    nameError.value = true;
  } else {
    nameError.value = false;
  }
}

function validateRegisterEmailField() {
  if (!registerEmail.value) {
    registerEmailError.value = false;
    return;
  }
  if (!validateEmail(registerEmail.value)) {
    registerEmailError.value = true;
  } else {
    registerEmailError.value = false;
  }
}

function validateRegisterPasswordField() {
  if (!registerPassword.value) {
    registerPasswordError.value = false;
    registerPasswordErrorMessage.value = "";
    return;
  }
  const passwordValidation = validatePassword(registerPassword.value);
  if (!passwordValidation.isValid) {
    registerPasswordError.value = true;
    registerPasswordErrorMessage.value =
      passwordValidation.message || "Senha inválida";
  } else {
    registerPasswordError.value = false;
    registerPasswordErrorMessage.value = "";
  }
  // Validar confirmação de senha se já foi preenchida
  if (confirmPassword.value) {
    validateConfirmPasswordField();
  }
}

function validateConfirmPasswordField() {
  if (!confirmPassword.value) {
    confirmPasswordError.value = false;
    return;
  }
  if (confirmPassword.value !== registerPassword.value) {
    confirmPasswordError.value = true;
  } else {
    confirmPasswordError.value = false;
  }
}

async function handleRegister() {
  try {
    const userData = {
      name: name.value.trim(),
      email: registerEmail.value,
      password_hash: registerPassword.value,
    };

    const response = await fetch("http://localhost:9090/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Erro no cadastro: ${response.status}`);
    }

    const result = await response.json();
    console.log("Usuário cadastrado com sucesso:", result);

    // Limpar formulário
    name.value = "";
    registerEmail.value = "";
    registerPassword.value = "";
    confirmPassword.value = "";

    // Emitir sucesso e redirecionar
    emit("success");
    router.push("/finance");
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);
    alert("Erro ao cadastrar usuário. Tente novamente.");
  }
}
</script>

<style scoped>
.login-card {
  display: grid;
  grid-template-rows: 20% 60% 20%;
  width: 100%;
  height: 100%;
}
.header {
  grid-row: 1 / 2;
  background-color: white;
}
.header-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100%;
}
.login-tab {
  display: flex;
  justify-content: center;
  align-items: center;
  grid: 1 / 2;
  font-weight: bold;
}
.register-tab {
  display: flex;
  justify-content: center;
  align-items: center;
  grid: 2 / 3;
  font-weight: bold;
}
.btn-header {
  background: transparent;
  border: 0;
  font-weight: 700;
  color: #555;
  cursor: pointer;
  height: 100%;
  width: 70%;
}
.content-login {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.content-register {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.login-google {
  display: grid;
  grid-template-columns: 10% 80% 10%;
}
.google {
  grid-column: 2 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
}

.divider-or {
  grid-row: 3 / 4;
  grid-column: 1 / 4;
  margin: 0;
  font:
    400 1rem/1.5 "Maven Pro",
    sans-serif;
  color: rgb(200, 200, 200);
  text-align: center;
  position: relative;
}
.divider-or::before,
.divider-or::after {
  content: "";
  position: relative;
  top: -0.1em;
  display: inline-block;
  width: 44%;
  height: 1px;
  background: rgb(200, 200, 200);
}
.divider-or::before {
  margin-right: 0.6em;
}
.divider-or::after {
  margin-left: 0.6em;
}
.field {
  position: relative;
  width: 100%;
  margin-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.field-input {
  width: 90%;
  padding: 12px 0 10px;
  background: transparent;
  border: 0;
  border-bottom: 2px solid rgba(0, 0, 0, 0.22);
  outline: 0;
  font-size: 16px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.field-label {
  position: absolute;
  left: 5%;
  top: 10px;
  color: rgba(0, 0, 0, 0.5);
  pointer-events: none;
  transform-origin: left top;
  transition:
    transform 0.18s ease,
    color 0.18s ease,
    top 0.18s ease;
}

.field-input:focus ~ .field-label,
.field-input:not(:placeholder-shown) ~ .field-label {
  top: -8px;
  transform: scale(0.85);
  color: black;
}

.field-input:focus {
  border-bottom-color: black;
}

.field-input:hover {
  border-bottom-color: rgba(0, 0, 0, 0.38);
  box-shadow: 0 2px 0 0 rgba(0, 0, 0, 0.06);
}

.field-label.error {
  color: red !important;
}

.field-input.error {
  border-bottom-color: red !important;
}

.error-message {
  color: red;
  font-size: 12px;
  margin-top: 8px;
  position: absolute;
  left: 5%;
  top: 100%;
  z-index: 10;
  background: white;
  padding: 2px 4px;
  border-radius: 2px;
}

.actions {
  display: grid;
  grid-template-rows: auto auto;
  align-items: center;
  justify-items: center;
  gap: 8px;
  margin-top: auto;
}

.action-btn {
  width: 100%;
  display: flex;
  justify-content: center;
}

.pill-btn {
  background: #7a14e3;
  color: #fff;
  font-weight: 600;
  letter-spacing: 0.4px;
  padding: 14px 28px;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
  transition:
    transform 0.12s ease,
    box-shadow 0.12s ease,
    filter 0.12s ease;
  width: 80%;
}

.pill-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.18);
  filter: brightness(1.03);
}

.pill-btn:disabled {
  background: #999 !important;
  cursor: not-allowed;
  opacity: 0.6 !important;
  box-shadow: none !important;
}

.forgot {
  width: 100%;
  display: flex;
  justify-content: center;
}

.forgot-link {
  background: transparent;
  border: 0;
  padding: 0;
  color: #7a14e3;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.15s ease;
}

.forgot-link:hover {
  color: #000;
}

.footer {
  display: grid;
  grid-template-rows: 1fr 1fr;
  background-color: white;
}
</style>

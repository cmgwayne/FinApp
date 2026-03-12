<template>
  <div class="login-illustration">
    <svg width="300" height="180" viewBox="0 0 300 180">
      <rect x="25" y="30" width="250" height="120" rx="12" fill="#252b43" />
      <polyline
        points="35,130 60,110 110,140 180,70 250,120"
        fill="none"
        stroke="#41b6e6"
        stroke-width="4"
      />
    </svg>
    <div class="caption">Reúna todas as suas finanças em um só lugar.</div>
  </div>
</template>

<script setup></script>

<style scoped>
.login-illustration {
  flex: 1;
  background: linear-gradient(110deg, #41b6e6 50%, #43eca8 80%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  color: #fff;
  min-height: 100%;
}
.caption {
  margin-top: 33px;
  font-size: 19px;
  font-weight: 500;
  text-align: center;
  color: #fff;
  letter-spacing: 0.5px;
}
svg {
  margin-top: 30px;
}
</style>

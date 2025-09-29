<script setup lang="ts">
import { ref } from "vue";
import { invoke } from "@tauri-apps/api/core";

const greetMsg = ref("");
const name = ref("");
const magicMsg = ref("");
const magicButtonColor = ref("#6366f1");

const magicMessages = [
  "✨ Abracadabra!",
  "🎩 Presto!",
  "🌟 Shazam!",
  "🔮 Magic happens!",
  "🦄 Unicorn power!",
  "🌈 Rainbow burst!",
  "⚡ Lightning strike!",
  "🎪 Ta-da!",
  "🌙 Moonlight magic!",
  "🔥 Fire spell!",
];

function performMagic() {
  // Random magic message
  const randomIndex = Math.floor(Math.random() * magicMessages.length);
  magicMsg.value = magicMessages[randomIndex];

  // Random color
  const colors = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#06b6d4",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
  ];
  magicButtonColor.value = colors[Math.floor(Math.random() * colors.length)];

  // Clear message after 3 seconds
  setTimeout(() => {
    magicMsg.value = "";
  }, 3000);
}

async function greet() {
  // Change color synchronously first
  const colors = [
    "#ef4444",
    "#f97316",
    "#eab308",
    "#22c55e",
    "#06b6d4",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
  ];
  magicButtonColor.value = colors[Math.floor(Math.random() * colors.length)];

  // Then update greet message asynchronously
  greetMsg.value = await invoke("greet", { name: name.value });
}
</script>

<template>
  <main class="container">
    <h1>Welcome to Tauri + Vue</h1>

    <div class="row">
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg" class="logo vite" alt="Vite logo" />
      </a>
      <a href="https://tauri.app" target="_blank">
        <img src="/tauri.svg" class="logo tauri" alt="Tauri logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
      </a>
    </div>
    <p>Click on the Tauri, Vite, and Vue logos to learn more.</p>

    <form class="row" @submit.prevent="greet">
      <input id="greet-input" v-model="name" placeholder="Enter a name..." />
      <button
        type="submit"
        class="magic-button"
        :style="{ backgroundColor: magicButtonColor }"
      >
        Greet
      </button>
    </form>

    <div class="magic-section">
      <button
        class="magic-button"
        @click="performMagic"
        :style="{ backgroundColor: magicButtonColor }"
      >
        Magic Button
      </button>
      <p v-if="magicMsg" class="magic-message">{{ magicMsg }}</p>
    </div>

    <p
      v-if="greetMsg"
      class="magic-message"
      :style="{
        color: magicButtonColor,
        textShadow: `0 0 10px ${magicButtonColor}33`,
      }"
    >
      {{ greetMsg }}
    </p>
  </main>
</template>

<style scoped>
.logo.vite:hover {
  filter: drop-shadow(0 0 2em #747bff);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #249b73);
}

.magic-section {
  margin: 2rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.magic-button {
  padding: 0.8em 1.5em;
  font-size: 1.1em;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.magic-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.magic-button:active {
  transform: translateY(0);
}

.magic-button::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.5s;
}

.magic-button:hover::before {
  left: 100%;
}

.magic-message {
  font-size: 1.2em;
  font-weight: 600;
  color: #6366f1;
  text-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
  animation: sparkle 1s ease-in-out;
}

@keyframes sparkle {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
<style>
:root {
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;

  color: #0f0f0f;
  background-color: #f6f6f6;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

.container {
  margin: 0;
  padding-top: 10vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: 0.75s;
}

.logo.tauri:hover {
  filter: drop-shadow(0 0 2em #24c8db);
}

.row {
  display: flex;
  justify-content: center;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}

a:hover {
  color: #535bf2;
}

h1 {
  text-align: center;
}

input,
button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  color: #0f0f0f;
  background-color: #ffffff;
  transition: border-color 0.25s;
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.2);
}

button {
  cursor: pointer;
}

button:hover {
  border-color: #396cd8;
}
button:active {
  border-color: #396cd8;
  background-color: #e8e8e8;
}

input,
button {
  outline: none;
}

#greet-input {
  margin-right: 5px;
}

@media (prefers-color-scheme: dark) {
  :root {
    color: #f6f6f6;
    background-color: #2f2f2f;
  }

  a:hover {
    color: #24c8db;
  }

  input,
  button {
    color: #ffffff;
    background-color: #0f0f0f98;
  }
  button:active {
    background-color: #0f0f0f69;
  }
}
</style>

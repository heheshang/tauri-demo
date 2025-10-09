<template>
  <div class="app-container">
    <!-- Animated background -->
    <div class="background-animation">
      <div class="floating-element element-1"></div>
      <div class="floating-element element-2"></div>
      <div class="floating-element element-3"></div>
      <div class="floating-element element-4"></div>
      <div class="floating-element element-5"></div>
    </div>
    
    <!-- Login Page -->
    <LoginPage 
      v-if="!isAuthenticated" 
      @login-success="handleLoginSuccess"
      @login-start="handleLoginStart"
    />
    
    <!-- Main App Content -->
    <template v-else>
      <header class="app-header">
        <div class="header-content">
          <div class="logo-section">
            <h1>🎰 彩票预测系统</h1>
            <p class="subtitle">基于算法的智能彩票号码预测</p>
          </div>
          <button @click="handleLogout" class="logout-btn">
            <span>退出登录</span>
            <span class="logout-icon">🚪</span>
          </button>
        </div>
      </header>

      <main class="container">
        <div class="lottery-container">
          <LotteryPage />
        </div>
      </main>
      
      <!-- Footer -->
      <footer class="app-footer">
        <div class="footer-content">
          <p class="footer-text">✨ 彩票预测仅供娱乐，理性购彩 ✨</p>
          <div class="footer-decoration">
            <span class="footer-icon">🍀</span>
            <span class="footer-icon">🎲</span>
            <span class="footer-icon">🎯</span>
          </div>
        </div>
      </footer>
    </template>

    <!-- Loading overlay during login transition -->
    <transition name="fade">
      <div v-if="isLoggingIn" class="loading-overlay">
        <div class="loading-content">
          <div class="loading-spinner"></div>
          <p>正在登录...</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import LotteryPage from './views/LotteryPage.vue';
import LoginPage from './views/LoginPage.vue';

// Authentication state
const isAuthenticated = ref(false);
const isLoggingIn = ref(false);

// Handle login success
const handleLoginSuccess = () => {
  isLoggingIn.value = true;
  setTimeout(() => {
    isAuthenticated.value = true;
    isLoggingIn.value = false;
  }, 1000);
};

// Handle login start
const handleLoginStart = () => {
  isLoggingIn.value = true;
};

// Handle logout
const handleLogout = () => {
  isAuthenticated.value = false;
};
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

/* Animated background */
.background-animation {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow: hidden;
}

.floating-element {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
  animation: float 20s ease-in-out infinite;
}

.element-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 15%;
  animation-delay: 4s;
}

.element-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 20%;
  animation-delay: 8s;
}

.element-4 {
  width: 120px;
  height: 120px;
  top: 30%;
  right: 30%;
  animation-delay: 12s;
}

.element-5 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  right: 10%;
  animation-delay: 16s;
}

/* App Header */
.app-header {
  padding: 1.5rem 1rem 0;
  position: relative;
  z-index: 10;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1.5rem 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.logo-section h1 {
  font-size: 2rem;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #6b7280;
  font-size: 1rem;
  margin: 0;
  font-weight: 500;
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
}

.logout-icon {
  font-size: 1.1rem;
}

.container {
  margin: 0;
  padding: 2rem 1rem;
  min-height: calc(100vh - 200px);
  position: relative;
  z-index: 1;
}

.lottery-container {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

/* Footer */
.app-footer {
  margin-top: 4rem;
  padding: 2rem 1rem;
  text-align: center;
}

.footer-content {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.footer-text {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0 0 1rem 0;
  font-weight: 500;
}

.footer-decoration {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.footer-icon {
  font-size: 1.2rem;
  animation: bounce 2s infinite;
}

.footer-icon:nth-child(2) {
  animation-delay: 0.5s;
}

.footer-icon:nth-child(3) {
  animation-delay: 1s;
}

/* Loading overlay */
.loading-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.loading-content {
  text-align: center;
  color: white;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Fade transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Responsive design */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .logo-section h1 {
    font-size: 1.5rem;
  }
  
  .container {
    padding: 1.5rem 1rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .background-animation {
    background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
  }
  
  .header-content {
    background: rgba(31, 41, 55, 0.9);
  }
  
  .logo-section h1 {
    background: linear-gradient(135deg, #a5b4fc 0%, #c4b5fd 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .subtitle {
    color: #d1d5db;
  }
  
  .footer-text {
    color: #d1d5db;
  }
  
  .footer-content {
    background: rgba(0, 0, 0, 0.2);
    border-color: rgba(255, 255, 255, 0.1);
  }
}
</style>

<style>
/* Global styles */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(241, 241, 241, 0.5);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(193, 193, 193, 0.7);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(168, 168, 168, 0.8);
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Focus styles for accessibility */
*:focus {
  outline: 2px solid #667eea;
  outline-offset: 2px;
}

/* Selection styles */
::selection {
  background: rgba(102, 126, 234, 0.3);
  color: inherit;
}
</style>

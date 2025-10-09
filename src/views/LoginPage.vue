<template>
  <div class="login-container">
    <!-- Animated background with lottery theme -->
    <div class="login-background">
      <div class="floating-ball ball-1"></div>
      <div class="floating-ball ball-2"></div>
      <div class="floating-ball ball-3"></div>
      <div class="floating-ball ball-4"></div>
      <div class="floating-ball ball-5"></div>
      <div class="floating-ball ball-6"></div>
      <div class="particle-network"></div>
    </div>

    <!-- Main login card -->
    <div class="login-card" :class="{ 'card-active': isActive }">
      <div class="card-glow"></div>
      
      <!-- Header with lottery theme -->
      <div class="login-header">
        <div class="logo-container">
          <div class="logo-icon">🎰</div>
          <div class="logo-pulse"></div>
        </div>
        <h1 class="login-title">彩票预测系统</h1>
        <p class="login-subtitle">开启您的幸运之旅</p>
      </div>

      <!-- Login form -->
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <div class="input-container">
            <span class="input-icon">👤</span>
            <input 
              v-model="loginForm.username" 
              type="text" 
              placeholder="请输入用户名"
              class="login-input"
              :class="{ 'input-focused': focusedInput === 'username' }"
              @focus="focusedInput = 'username'"
              @blur="focusedInput = ''"
              required
            />
            <div class="input-line"></div>
          </div>
        </div>

        <div class="form-group">
          <div class="input-container">
            <span class="input-icon">🔒</span>
            <input 
              v-model="loginForm.password" 
              type="password" 
              placeholder="请输入密码"
              class="login-input"
              :class="{ 'input-focused': focusedInput === 'password' }"
              @focus="focusedInput = 'password'"
              @blur="focusedInput = ''"
              required
            />
            <div class="input-line"></div>
          </div>
        </div>

        <!-- Remember me and forgot password -->
        <div class="form-options">
          <label class="remember-me">
            <input type="checkbox" v-model="loginForm.remember" />
            <span class="checkmark"></span>
            <span class="remember-text">记住我</span>
          </label>
          <a href="#" class="forgot-password">忘记密码？</a>
        </div>

        <!-- Login button with lottery theme -->
        <button type="submit" class="login-button" :disabled="isLoading">
          <span class="button-text">{{ isLoading ? '登录中...' : '立即登录' }}</span>
          <div class="button-glow"></div>
          <div class="button-particles" v-if="isLoading">
            <span class="particle" v-for="i in 6" :key="i"></span>
          </div>
        </button>
      </form>

      <!-- Social login options -->
      <div class="social-login">
        <div class="divider">
          <span class="divider-text">或使用以下方式登录</span>
        </div>
        <div class="social-buttons">
          <button class="social-btn wechat" @click="socialLogin('wechat')">
            <span class="social-icon">💚</span>
            <span>微信登录</span>
          </button>
          <button class="social-btn qq" @click="socialLogin('qq')">
            <span class="social-icon">🐧</span>
            <span>QQ登录</span>
          </button>
        </div>
      </div>

      <!-- Registration link -->
      <div class="register-link">
        <span>还没有账号？</span>
        <a href="#" class="register-btn">立即注册</a>
      </div>
    </div>

    <!-- Floating lottery numbers animation -->
    <div class="floating-numbers">
      <span class="floating-number" v-for="num in floatingNumbers" :key="num.id" 
            :style="{ left: num.left + '%', top: num.top + '%', animationDelay: num.delay + 's' }">
        {{ num.value }}
      </span>
    </div>

    <!-- Success/Error message -->
    <transition name="message">
      <div v-if="message" :class="['message', messageType]">
        {{ message }}
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';

interface LoginForm {
  username: string;
  password: string;
  remember: boolean;
}

interface FloatingNumber {
  id: number;
  value: string;
  left: number;
  top: number;
  delay: number;
}

const loginForm = reactive<LoginForm>({
  username: '',
  password: '',
  remember: false
});

const isLoading = ref(false);
const isActive = ref(false);
const focusedInput = ref('');
const message = ref('');
const messageType = ref<'success' | 'error'>('success');

const floatingNumbers = ref<FloatingNumber[]>([]);

// Generate floating lottery numbers
const generateFloatingNumbers = () => {
  const numbers = [];
  for (let i = 0; i < 15; i++) {
    numbers.push({
      id: i,
      value: Math.floor(Math.random() * 33 + 1).toString(),
      left: Math.random() * 90 + 5,
      top: Math.random() * 80 + 10,
      delay: Math.random() * 5
    });
  }
  return numbers;
};

onMounted(() => {
  floatingNumbers.value = generateFloatingNumbers();
  isActive.value = true;
});

// Define emits
const emit = defineEmits<{
  loginSuccess: [];
  loginStart: [];
}>();

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    showMessage('请填写完整的登录信息', 'error');
    return;
  }

  isLoading.value = true;
  emit('loginStart');
  
  try {
    // Simulate login API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate successful login
    showMessage('登录成功！正在跳转...', 'success');
    
    // Emit login success event to parent
    setTimeout(() => {
      emit('loginSuccess');
    }, 1500);
    
  } catch (error) {
    showMessage('登录失败，请检查用户名和密码', 'error');
  } finally {
    isLoading.value = false;
  }
};

const socialLogin = (platform: string) => {
  showMessage(`正在跳转到${platform === 'wechat' ? '微信' : 'QQ'}登录...`, 'success');
};

const showMessage = (text: string, type: 'success' | 'error') => {
  message.value = text;
  messageType.value = type;
  setTimeout(() => {
    message.value = '';
  }, 3000);
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Animated background */
.login-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.floating-ball {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  animation: float 15s ease-in-out infinite;
}

.ball-1 { width: 300px; height: 300px; top: -150px; left: -150px; animation-delay: 0s; }
.ball-2 { width: 200px; height: 200px; top: 20%; right: -100px; animation-delay: 3s; }
.ball-3 { width: 150px; height: 150px; bottom: 10%; left: 10%; animation-delay: 6s; }
.ball-4 { width: 100px; height: 100px; top: 60%; left: 80%; animation-delay: 9s; }
.ball-5 { width: 120px; height: 120px; bottom: 30%; right: 20%; animation-delay: 12s; }
.ball-6 { width: 80px; height: 80px; top: 40%; left: 50%; animation-delay: 15s; }

.particle-network {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  animation: particleMove 20s linear infinite;
}

/* Login card */
.login-card {
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 30px;
  padding: 3rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 
    0 25px 50px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  transform: translateY(50px);
  opacity: 0;
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-active {
  transform: translateY(0);
  opacity: 1;
}

.card-glow {
  position: absolute;
  inset: -2px;
  border-radius: 32px;
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb, #f5576c);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
  z-index: -1;
  opacity: 0.7;
}

/* Header */
.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.logo-container {
  position: relative;
  display: inline-block;
  margin-bottom: 1rem;
}

.logo-icon {
  font-size: 3rem;
  display: inline-block;
  animation: logoBounce 2s ease-in-out infinite;
}

.logo-pulse {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  opacity: 0.3;
  animation: pulse 2s ease-in-out infinite;
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 0.5rem 0;
}

.login-subtitle {
  color: #6b7280;
  font-size: 1rem;
  margin: 0;
}

/* Form */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  position: relative;
}

.input-container {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
  z-index: 2;
}

.login-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.login-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.input-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.login-input:focus ~ .input-line {
  transform: scaleX(1);
}

/* Form options */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0.5rem 0;
}

.remember-me {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.9rem;
  color: #6b7280;
}

.remember-me input[type="checkbox"] {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  margin-right: 0.5rem;
  position: relative;
  transition: all 0.3s ease;
}

.remember-me input[type="checkbox"]:checked + .checkmark {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-color: transparent;
}

.remember-me input[type="checkbox"]:checked + .checkmark::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.forgot-password {
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: #764ba2;
}

/* Login button */
.login-button {
  position: relative;
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.button-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.login-button:hover .button-glow {
  transform: translateX(100%);
}

.button-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: white;
  border-radius: 50%;
  animation: particleFloat 1s ease-out infinite;
}

.particle:nth-child(1) { top: 20%; left: 20%; animation-delay: 0s; }
.particle:nth-child(2) { top: 30%; right: 25%; animation-delay: 0.2s; }
.particle:nth-child(3) { bottom: 25%; left: 30%; animation-delay: 0.4s; }
.particle:nth-child(4) { bottom: 20%; right: 20%; animation-delay: 0.6s; }
.particle:nth-child(5) { top: 50%; left: 10%; animation-delay: 0.8s; }
.particle:nth-child(6) { top: 50%; right: 10%; animation-delay: 1s; }

/* Social login */
.social-login {
  margin-top: 2rem;
}

.divider {
  text-align: center;
  margin-bottom: 1.5rem;
  position: relative;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #d1d5db, transparent);
}

.divider-text {
  background: white;
  padding: 0 1rem;
  color: #6b7280;
  font-size: 0.9rem;
  position: relative;
}

.social-buttons {
  display: flex;
  gap: 1rem;
}

.social-btn {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.social-btn:hover {
  background: #f9fafb;
  border-color: #667eea;
  transform: translateY(-1px);
}

.social-icon {
  font-size: 1.2rem;
}

/* Register link */
.register-link {
  text-align: center;
  margin-top: 1.5rem;
  color: #6b7280;
  font-size: 0.9rem;
}

.register-btn {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  margin-left: 0.5rem;
  transition: color 0.3s ease;
}

.register-btn:hover {
  color: #764ba2;
}

/* Floating numbers */
.floating-numbers {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.floating-number {
  position: absolute;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  animation: floatNumber 8s ease-in-out infinite;
  opacity: 0.3;
}

/* Message */
.message {
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 1rem 2rem;
  border-radius: 10px;
  color: white;
  font-weight: 500;
  z-index: 1000;
  animation: slideDown 0.3s ease;
}

.message.success {
  background: linear-gradient(135deg, #10b981, #059669);
}

.message.error {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

@keyframes particleMove {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100px); }
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes logoBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.2); opacity: 0.1; }
}

@keyframes particleFloat {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-30px) scale(0); opacity: 0; }
}

@keyframes floatNumber {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(180deg); }
}

@keyframes slideDown {
  from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
  to { transform: translateX(-50%) translateY(0); opacity: 1; }
}

/* Message transitions */
.message-enter-active, .message-leave-active {
  transition: all 0.3s ease;
}

.message-enter-from, .message-leave-to {
  transform: translateX(-50%) translateY(-100%);
  opacity: 0;
}

/* Responsive design */
@media (max-width: 480px) {
  .login-card {
    margin: 1rem;
    padding: 2rem;
  }
  
  .login-title {
    font-size: 1.5rem;
  }
  
  .social-buttons {
    flex-direction: column;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .login-card {
    background: rgba(31, 41, 55, 0.95);
    color: white;
  }
  
  .login-input {
    background: rgba(55, 65, 81, 0.8);
    color: white;
  }
  
  .login-input::placeholder {
    color: #9ca3af;
  }
  
  .social-btn {
    background: rgba(55, 65, 81, 0.8);
    color: white;
    border-color: #4b5563;
  }
  
  .social-btn:hover {
    background: rgba(75, 85, 99, 0.8);
  }
  
  .divider-text {
    background: rgba(31, 41, 55, 0.95);
  }
}
</style>

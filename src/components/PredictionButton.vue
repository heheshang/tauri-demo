<template>
  <div class="prediction-container">
    <GlassButton
      variant="primary"
      :loading="loading"
      :disabled="disabled"
      :full-width="true"
      @click="$emit('predict')"
      class="predict-btn"
      size="large"
      animated
      icon="🔮"
    >
      <span v-if="loading" class="btn-content-loading">
        <span class="loading-text">{{ loadingTexts[loadingIndex] }}</span>
      </span>
      <span v-else class="btn-content">
        <span class="magic-icon">🔮</span>
        <span>{{ buttonText }}</span>
      </span>
    </GlassButton>
    
    <!-- Advanced Loading Animation -->
    <transition name="fade">
      <div v-if="loading" class="loading-animation">
        <div class="crystal-ball-container">
          <div class="crystal-ball">
            <div class="inner-glow"></div>
            <div class="outer-glow"></div>
            <div class="stars">
              <span v-for="i in 6" :key="i" class="star" :class="`star-${i}`">✨</span>
            </div>
          </div>
        </div>
        
        <div class="loading-text-container">
          <p class="loading-main-text">{{ loadingTexts[loadingIndex] }}</p>
          <p class="loading-subtitle">正在分析星象，预测幸运号码...</p>
          <div class="loading-progress">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
            </div>
            <span class="progress-text">{{ progress }}%</span>
          </div>
        </div>
        
        <div class="floating-numbers">
          <span 
            v-for="(number, index) in floatingNumbers" 
            :key="index"
            class="floating-number"
            :class="`number-${index}`"
          >
            {{ number }}
          </span>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import GlassButton from './ui/GlassButton.vue';

const props = defineProps<{
  loading: boolean;
  disabled: boolean;
}>();

defineEmits<{
  predict: [];
}>();

const buttonText = computed(() => {
  return props.loading ? '预测中...' : '开始预测';
});

// Loading animation data
const loadingTexts = [
  '正在连接宇宙...',
  '分析星象数据中...',
  '计算幸运号码...',
  '生成预测结果...',
  '即将揭晓...'
];

const loadingIndex = ref(0);
const progress = ref(0);
const floatingNumbers = ref<number[]>([]);

let loadingInterval: number | null = null;
let progressInterval: number | null = null;
let numbersInterval: number | null = null;

// Generate random floating numbers
function generateFloatingNumbers() {
  floatingNumbers.value = Array.from({ length: 8 }, () => Math.floor(Math.random() * 33) + 1);
}

// Start loading animations
function startLoadingAnimations() {
  // Text cycling
  loadingIndex.value = 0;
  loadingInterval = window.setInterval(() => {
    loadingIndex.value = (loadingIndex.value + 1) % loadingTexts.length;
  }, 2000);

  // Progress bar
  progress.value = 0;
  progressInterval = window.setInterval(() => {
    if (progress.value < 95) {
      progress.value += Math.random() * 15 + 5;
    } else if (progress.value < 100) {
      progress.value += Math.random() * 5 + 1;
    }
  }, 300);

  // Floating numbers
  generateFloatingNumbers();
  numbersInterval = window.setInterval(generateFloatingNumbers, 1500);
}

// Stop loading animations
function stopLoadingAnimations() {
  if (loadingInterval) {
    clearInterval(loadingInterval);
    loadingInterval = null;
  }
  if (progressInterval) {
    clearInterval(progressInterval);
    progressInterval = null;
  }
  if (numbersInterval) {
    clearInterval(numbersInterval);
    numbersInterval = null;
  }
  
  // Reset progress
  setTimeout(() => {
    progress.value = 0;
    loadingIndex.value = 0;
  }, 500);
}

// Watch loading state
watch(() => props.loading, (newLoading) => {
  if (newLoading) {
    startLoadingAnimations();
  } else {
    stopLoadingAnimations();
  }
});

onUnmounted(() => {
  stopLoadingAnimations();
});
</script>

<style scoped>
.prediction-container {
  text-align: center;
  margin: 2rem 0;
}

.predict-btn {
  padding: 1.5rem 4rem;
  font-size: 1.3rem;
  font-weight: 700;
  border-radius: 60px;
  position: relative;
  overflow: hidden;
  box-shadow: 
    0 12px 40px rgba(102, 126, 234, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.btn-content-loading {
  display: flex;
  align-items: center;
  justify-content: center;
}

.magic-icon {
  font-size: 1.8rem;
  animation: float 2s ease-in-out infinite;
}

.loading-text {
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* Advanced Loading Animation */
.loading-animation {
  margin-top: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  position: relative;
}

.crystal-ball-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.crystal-ball {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%);
  position: relative;
  box-shadow: 
    0 0 50px rgba(102, 126, 234, 0.6),
    inset 0 0 30px rgba(255, 255, 255, 0.2);
  animation: crystalFloat 3s ease-in-out infinite;
  overflow: hidden;
}

.inner-glow {
  position: absolute;
  top: 20%;
  left: 20%;
  width: 30%;
  height: 30%;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 100%);
  border-radius: 50%;
  animation: glowPulse 2s ease-in-out infinite alternate;
}

.outer-glow {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
  animation: outerGlow 4s ease-in-out infinite;
}

.stars {
  position: absolute;
  inset: 0;
}

.star {
  position: absolute;
  font-size: 0.8rem;
  animation: starTwinkle 2s ease-in-out infinite;
}

.star-1 { top: 15%; left: 20%; animation-delay: 0s; }
.star-2 { top: 25%; right: 25%; animation-delay: 0.3s; }
.star-3 { bottom: 30%; left: 15%; animation-delay: 0.6s; }
.star-4 { bottom: 20%; right: 20%; animation-delay: 0.9s; }
.star-5 { top: 40%; left: 45%; animation-delay: 1.2s; }
.star-6 { bottom: 40%; right: 40%; animation-delay: 1.5s; }

.loading-text-container {
  text-align: center;
  max-width: 300px;
}

.loading-main-text {
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
  animation: textGlow 2s ease-in-out infinite alternate;
}

.loading-subtitle {
  color: #6b7280;
  font-style: italic;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.loading-progress {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: rgba(229, 231, 235, 0.5);
  border-radius: 3px;
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
  box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
}

.progress-text {
  font-size: 0.8rem;
  font-weight: 600;
  color: #667eea;
  min-width: 35px;
}

.floating-numbers {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.floating-number {
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.8) 0%, rgba(220, 38, 38, 0.8) 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.8rem;
  box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
  animation: floatNumber 4s ease-in-out infinite;
}

.number-0 { top: 10%; left: 10%; animation-delay: 0s; }
.number-1 { top: 20%; right: 15%; animation-delay: 0.5s; }
.number-2 { bottom: 30%; left: 20%; animation-delay: 1s; }
.number-3 { bottom: 10%; right: 10%; animation-delay: 1.5s; }
.number-4 { top: 50%; left: 5%; animation-delay: 2s; }
.number-5 { top: 30%; right: 5%; animation-delay: 2.5s; }
.number-6 { bottom: 50%; left: 15%; animation-delay: 3s; }
.number-7 { bottom: 20%; right: 25%; animation-delay: 3.5s; }

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes crystalFloat {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-15px) scale(1.05); }
}

@keyframes glowPulse {
  0% { opacity: 0.6; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1.2); }
}

@keyframes outerGlow {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.1); }
}

@keyframes starTwinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

@keyframes textGlow {
  0% { opacity: 0.8; }
  100% { opacity: 1; text-shadow: 0 0 10px rgba(102, 126, 234, 0.5); }
}

@keyframes floatNumber {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% { 
    transform: translateY(-20px) rotate(180deg);
    opacity: 1;
  }
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Responsive design */
@media (max-width: 768px) {
  .predict-btn {
    padding: 1.25rem 3rem;
    font-size: 1.1rem;
  }
  
  .crystal-ball-container {
    width: 100px;
    height: 100px;
  }
  
  .loading-main-text {
    font-size: 1rem;
  }
  
  .floating-number {
    width: 25px;
    height: 25px;
    font-size: 0.7rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .loading-main-text {
    color: #f9fafb;
  }
  
  .loading-subtitle {
    color: #d1d5db;
  }
  
  .progress-bar {
    background: rgba(55, 65, 81, 0.5);
  }
}
</style>

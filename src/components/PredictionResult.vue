<template>
  <transition name="result-reveal">
    <div v-if="result" class="prediction-result">
      <GlassCard variant="success" hoverable interactive>
        <template #header>
          <div class="result-header">
            <h3>🔮 预测结果</h3>
            <div class="result-badge">
              <span class="badge-icon">🎯</span>
              <span class="badge-text">{{ lotteryName }}</span>
            </div>
          </div>
        </template>
        
        <div class="result-content">
          <div class="result-display">
            <div class="lottery-title">{{ lotteryName }}</div>
            
            <!-- Number reveal animation container -->
            <div class="numbers-container">
              <!-- Regular numbers (Red balls) -->
              <div v-if="regularNumbers.length > 0" class="number-group">
                <div class="group-header">
                  <div class="group-label">红球</div>
                  <div class="group-description">主号码</div>
                </div>
                <div class="numbers-reveal">
                  <transition-group name="ball-reveal" tag="div" class="balls-grid">
                    <div 
                      v-for="(number, index) in regularNumbers" 
                      :key="`red-${number}-${index}`"
                      class="number-ball red"
                      :style="{ animationDelay: `${index * 0.15}s` }"
                    >
                      <div class="ball-inner">
                        <span class="ball-number">{{ formatNumber(number) }}</span>
                        <div class="ball-shine"></div>
                      </div>
                    </div>
                  </transition-group>
                </div>
              </div>
              
              <!-- Special numbers (Blue balls) -->
              <div v-if="specialNumbers.length > 0" class="number-group">
                <div class="group-header">
                  <div class="group-label">蓝球</div>
                  <div class="group-description">特别号码</div>
                </div>
                <div class="numbers-reveal">
                  <transition-group name="ball-reveal" tag="div" class="balls-grid">
                    <div 
                      v-for="(number, index) in specialNumbers" 
                      :key="`blue-${number}-${index}`"
                      class="number-ball blue"
                      :style="{ animationDelay: `${(regularNumbers.length + index) * 0.15}s` }"
                    >
                      <div class="ball-inner">
                        <span class="ball-number">{{ formatNumber(number) }}</span>
                        <div class="ball-shine"></div>
                      </div>
                    </div>
                  </transition-group>
                </div>
              </div>
            </div>
            
            <!-- Lucky stars animation -->
            <div class="lucky-stars">
              <span 
                v-for="i in 5" 
                :key="`star-${i}`"
                class="lucky-star"
                :class="`star-${i}`"
              >
                ⭐
              </span>
            </div>
          </div>
        </div>
        
        <template #footer>
          <div class="result-footer">
            <div class="result-tips">
              <span class="tip-icon">💡</span>
              <span class="tip-text">温馨提示：彩票具有随机性，预测结果仅供参考</span>
            </div>
            <div class="result-actions">
              <GlassButton 
                variant="ghost" 
                size="small"
                icon="🔄"
                @click="$emit('regenerate')"
              >
                重新生成
              </GlassButton>
              <GlassButton 
                variant="glass" 
                size="small"
                icon="📋"
                @click="copyResult"
              >
                复制结果
              </GlassButton>
            </div>
          </div>
        </template>
      </GlassCard>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue';
import GlassCard from './ui/GlassCard.vue';
import GlassButton from './ui/GlassButton.vue';

interface Props {
  result: string;
  regularNumbers: number[];
  specialNumbers: number[];
  lotteryName: string;
}

const props = withDefaults(defineProps<Props>(), {
  result: '',
  regularNumbers: () => [],
  specialNumbers: () => [],
  lotteryName: ''
});

const emit = defineEmits<{
  regenerate: [];
}>();

const showResult = ref(false);

// Trigger reveal animation when component mounts
nextTick(() => {
  showResult.value = true;
});

function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

function copyResult() {
  const resultText = `${props.lotteryName}: 红球 ${props.regularNumbers.map(formatNumber).join(', ')}${props.specialNumbers.length > 0 ? ', 蓝球 ' + props.specialNumbers.map(formatNumber).join(', ') : ''}`;
  
  navigator.clipboard.writeText(resultText).then(() => {
    // Show copy success feedback
    const button = event?.target as HTMLElement;
    const originalText = button.textContent;
    button.textContent = '✅ 已复制';
    setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
  });
}

// Computed properties for animations
const totalBalls = computed(() => props.regularNumbers.length + props.specialNumbers.length);
const animationDuration = computed(() => `${totalBalls.value * 0.15 + 0.5}s`);
</script>

<style scoped>
.prediction-result {
  animation: resultSlideIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.result-header h3 {
  margin: 0;
  color: #374151;
  font-size: 1.25rem;
  font-weight: 700;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.result-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(16, 185, 129, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.badge-icon {
  font-size: 1.1rem;
  animation: bounce 2s infinite;
}

.badge-text {
  font-weight: 600;
  color: #047857;
  font-size: 0.9rem;
}

.result-content {
  background: rgba(249, 250, 251, 0.5);
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
}

.result-display {
  text-align: center;
}

.lottery-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #374151;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.numbers-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.number-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.group-header {
  text-align: center;
}

.group-label {
  font-weight: 700;
  color: #374151;
  font-size: 1.1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.25rem;
}

.group-description {
  color: #6b7280;
  font-size: 0.85rem;
  font-weight: 500;
}

.numbers-reveal {
  perspective: 1000px;
}

.balls-grid {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

.number-ball {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.3rem;
  color: white;
  position: relative;
  transform-style: preserve-3d;
  animation: ballReveal 0.8s ease-out forwards;
  opacity: 0;
  transform: rotateY(-90deg) scale(0.5);
}

.ball-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.ball-number {
  position: relative;
  z-index: 2;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.ball-shine {
  position: absolute;
  top: 10%;
  left: 15%;
  width: 25%;
  height: 25%;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 1;
}

.number-ball.red {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  box-shadow: 
    0 8px 25px rgba(239, 68, 68, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.number-ball.blue {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  box-shadow: 
    0 8px 25px rgba(59, 130, 246, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.number-ball:hover {
  transform: rotateY(0deg) scale(1.1) !important;
  box-shadow: 
    0 12px 35px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.lucky-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.lucky-star {
  position: absolute;
  font-size: 1.2rem;
  animation: starFloat 3s ease-in-out infinite;
  opacity: 0.7;
}

.star-1 { top: 10%; left: 15%; animation-delay: 0s; }
.star-2 { top: 20%; right: 20%; animation-delay: 0.6s; }
.star-3 { bottom: 25%; left: 10%; animation-delay: 1.2s; }
.star-4 { bottom: 15%; right: 15%; animation-delay: 1.8s; }
.star-5 { top: 50%; left: 5%; animation-delay: 2.4s; }

.result-footer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.result-tips {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(254, 243, 199, 0.8);
  padding: 1rem 1.25rem;
  border-radius: 12px;
  border-left: 4px solid #f59e0b;
  color: #92400e;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

.tip-icon {
  font-size: 1.3rem;
  animation: tipPulse 2s infinite;
}

.result-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Animations */
@keyframes resultSlideIn {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes ballReveal {
  0% {
    opacity: 0;
    transform: rotateY(-90deg) scale(0.5);
  }
  50% {
    opacity: 0.8;
    transform: rotateY(-45deg) scale(0.8);
  }
  100% {
    opacity: 1;
    transform: rotateY(0deg) scale(1);
  }
}

@keyframes starFloat {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-10px) rotate(180deg);
    opacity: 1;
  }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes tipPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Transition animations */
.result-reveal-enter-active {
  transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.result-reveal-enter-from {
  opacity: 0;
  transform: translateY(50px) scale(0.8);
}

.ball-reveal-enter-active {
  transition: all 0.6s ease-out;
}

.ball-reveal-enter-from {
  opacity: 0;
  transform: rotateY(-90deg) scale(0.3);
}

/* Responsive design */
@media (max-width: 768px) {
  .result-content {
    padding: 1.5rem;
  }
  
  .lottery-title {
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
  }
  
  .number-ball {
    width: 50px;
    height: 50px;
    font-size: 1.1rem;
  }
  
  .balls-grid {
    gap: 0.75rem;
  }
  
  .result-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .result-actions {
    flex-direction: column;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .result-header h3 {
    background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .lottery-title {
    background: linear-gradient(135deg, #a5b4fc 0%, #c4b5fd 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .group-label {
    color: #f9fafb;
  }
  
  .group-description {
    color: #d1d5db;
  }
  
  .result-content {
    background: rgba(17, 24, 39, 0.5);
  }
  
  .result-tips {
    background: rgba(146, 64, 14, 0.2);
    border-left-color: #f59e0b;
    color: #fef3c7;
  }
}
</style>

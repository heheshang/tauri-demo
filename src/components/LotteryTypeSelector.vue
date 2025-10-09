<template>
  <GlassCard variant="primary" hoverable interactive>
    <template #header>
      <div class="selector-header">
        <h3>🎯 选择彩票类型</h3>
        <div class="selector-indicator">
          <span class="indicator-dot" :class="{ active: selectedLotteryType }"></span>
          <span class="indicator-text">已选择</span>
        </div>
      </div>
    </template>
    
    <div class="lottery-types">
      <GlassButton
        v-for="type in lotteryTypes"
        :key="type.id"
        :variant="selectedLotteryType === type.id ? 'primary' : 'glass'"
        :class="{ active: selectedLotteryType === type.id }"
        :icon="getLotteryIcon(type.id)"
        size="medium"
        animated
        @click="$emit('select', type.id)"
      >
        {{ type.name }}
      </GlassButton>
    </div>
    
    <template #footer>
      <div class="selector-footer">
        <div class="selected-info" v-if="selectedLotteryType">
          <span class="info-icon">✨</span>
          <span class="info-text">当前选择: {{ getSelectedLotteryName() }}</span>
        </div>
        <div class="selection-hint" v-else>
          <span class="hint-icon">💡</span>
          <span class="hint-text">请选择一种彩票类型开始预测</span>
        </div>
      </div>
    </template>
  </GlassCard>
</template>

<script setup lang="ts">
import { lotteryTypes } from '../modules/lottery/types';
import GlassCard from './ui/GlassCard.vue';
import GlassButton from './ui/GlassButton.vue';

const props = defineProps({
  selectedLotteryType: {
    type: String,
    required: true
  }
});

defineEmits(['select']);

function getLotteryIcon(typeId: string): string {
  const iconMap: Record<string, string> = {
    'double-color': '🎱',
    'super-lotto': '🎯',
    'welfare-3d': '🔢',
    'arrange-5': '🎲'
  };
  return iconMap[typeId] || '🎰';
}

function getSelectedLotteryName(): string {
  const selected = lotteryTypes.find(type => type.id === props.selectedLotteryType);
  return selected?.name || '';
}
</script>

<style scoped>
.selector-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.selector-header h3 {
  margin: 0;
  color: #374151;
  font-size: 1.25rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.selector-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.indicator-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d1d5db;
  transition: all 0.3s ease;
}

.indicator-dot.active {
  background: #10b981;
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
  animation: pulse 2s infinite;
}

.indicator-text {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.lottery-types {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  padding: 0.5rem 0;
}

.lottery-types .glass-button {
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  font-weight: 600;
  text-align: center;
  min-height: 60px;
}

.lottery-types .glass-button.active {
  transform: scale(1.05);
  box-shadow: 
    0 12px 40px rgba(102, 126, 234, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.lottery-types .glass-button:not(.active):hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.15);
}

.selector-footer {
  padding-top: 1rem;
}

.selected-info,
.selection-hint {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  font-size: 0.9rem;
}

.selected-info {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  color: #047857;
}

.selection-hint {
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid rgba(245, 158, 11, 0.2);
  color: #92400e;
}

.info-icon,
.hint-icon {
  font-size: 1.1rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
}

/* Responsive design */
@media (max-width: 768px) {
  .lottery-types {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.75rem;
  }
  
  .selector-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .selector-header h3 {
    font-size: 1.1rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .selector-header h3 {
    background: linear-gradient(135deg, #a5b4fc 0%, #c4b5fd 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .indicator-text {
    color: #d1d5db;
  }
}
</style>

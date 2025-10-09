<template>
  <GlassCard variant="info" hoverable>
    <template #header>
      <div class="history-header">
        <h3>📊 预测历史</h3>
        <div class="header-actions">
          <GlassButton
            v-if="history.length > 0"
            variant="danger"
            size="small"
            icon="🗑️"
            @click="showClearConfirm = true"
          >
            清空历史
          </GlassButton>
          <div class="history-stats" v-if="history.length > 0">
            <span class="stat-item">
              <span class="stat-icon">🎯</span>
              <span class="stat-text">{{ history.length }} 条记录</span>
            </span>
          </div>
        </div>
      </div>
    </template>
    
    <div class="history-content">
      <div v-if="history.length === 0" class="empty-history">
        <div class="empty-icon">📝</div>
        <p>暂无预测记录</p>
        <p class="empty-subtitle">开始预测来查看历史记录</p>
      </div>
      
      <div v-else class="history-list">
        <transition-group name="history-item" tag="div">
          <div 
            v-for="(record, index) in sortedHistory" 
            :key="`record-${record.timestamp}-${index}`"
            class="history-item"
            :class="{ 'latest': index === 0 }"
          >
            <div class="history-main">
              <div class="history-info">
                <div class="lottery-type">
                  <span class="type-icon">🎯</span>
                  <span class="type-name">{{ record.type }}</span>
                  <span v-if="index === 0" class="latest-badge">最新</span>
                </div>
                <div class="timestamp">{{ formatTimestamp(record.timestamp) }}</div>
              </div>
              
              <div class="history-numbers">
                <transition-group name="number-chip" tag="div" class="numbers-grid">
                  <span 
                    v-for="(number, numIndex) in record.numbers" 
                    :key="`num-${number}-${numIndex}-${record.timestamp}`"
                    :class="['number-chip', getNumberClass(numIndex, record.numbers.length)]"
                    :style="{ animationDelay: `${numIndex * 0.1}s` }"
                  >
                    {{ formatNumber(number) }}
                  </span>
                </transition-group>
              </div>
            </div>
            
            <div class="history-actions">
              <GlassButton
                variant="ghost"
                size="mini"
                icon="📋"
                @click="copyRecord(record)"
                class="action-btn"
              >
                复制
              </GlassButton>
              <GlassButton
                variant="glass"
                size="mini"
                icon="🔄"
                @click="useNumbers(record)"
                class="action-btn"
              >
                使用
              </GlassButton>
            </div>
          </div>
        </transition-group>
      </div>
    </div>
    
    <!-- Clear confirmation dialog -->
    <transition name="dialog-fade">
      <div v-if="showClearConfirm" class="confirm-dialog-overlay" @click="showClearConfirm = false">
        <div class="confirm-dialog" @click.stop>
          <div class="dialog-header">
            <span class="dialog-icon">⚠️</span>
            <h4>清空历史记录</h4>
          </div>
          <p class="dialog-message">
            确定要清空所有预测历史记录吗？此操作无法撤销。
          </p>
          <div class="dialog-actions">
            <GlassButton
              variant="secondary"
              size="small"
              @click="showClearConfirm = false"
            >
              取消
            </GlassButton>
            <GlassButton
              variant="danger"
              size="small"
              icon="🗑️"
              @click="confirmClear"
            >
              确认清空
            </GlassButton>
          </div>
        </div>
      </div>
    </transition>
  </GlassCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import GlassCard from './ui/GlassCard.vue';
import GlassButton from './ui/GlassButton.vue';
import type { PredictionRecord } from '../modules/lottery/types';

interface Props {
  history: PredictionRecord[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  clear: [];
  useNumbers: [numbers: number[]];
}>();

const showClearConfirm = ref(false);

// Computed properties
const sortedHistory = computed(() => {
  return [...props.history].reverse();
});

// Methods
function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  // Less than 1 minute
  if (diff < 60000) {
    return '刚刚';
  }
  
  // Less than 1 hour
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `${minutes}分钟前`;
  }
  
  // Less than 1 day
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours}小时前`;
  }
  
  // Show date for older records
  return date.toLocaleDateString('zh-CN');
}

function getNumberClass(index: number, total: number): string {
  // Determine color based on lottery type and position
  if (total === 7) { // Double-color ball or Super Lotto
    return index < 6 ? 'red' : 'blue';
  } else if (total === 3) { // Welfare 3D
    return 'red';
  } else if (total === 5) { // Arrange 5
    return 'red';
  } else {
    return 'red'; // Default to red
  }
}

function copyRecord(record: PredictionRecord) {
  const resultText = `${record.type}: ${record.numbers.map(formatNumber).join(', ')}`;
  
  navigator.clipboard.writeText(resultText).then(() => {
    // Show feedback
    console.log('预测结果已复制到剪贴板');
  });
}

function useNumbers(record: PredictionRecord) {
  emit('useNumbers', record.numbers);
}

function confirmClear() {
  showClearConfirm.value = false;
  emit('clear');
}
</script>

<style scoped>
.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.history-header h3 {
  margin: 0;
  color: #374151;
  font-size: 1.25rem;
  font-weight: 700;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.history-stats {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(59, 130, 246, 0.1);
  padding: 0.5rem 0.75rem;
  border-radius: 20px;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.stat-icon {
  font-size: 1rem;
}

.stat-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1d4ed8;
}

.history-content {
  min-height: 200px;
}

.empty-history {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  color: #9ca3af;
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  opacity: 0.6;
  animation: float 3s ease-in-out infinite;
}

.empty-history p {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 500;
}

.empty-subtitle {
  font-size: 0.9rem !important;
  color: #9ca3af !important;
  margin-top: 0.5rem !important;
}

.history-list {
  max-height: 500px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.history-item {
  background: rgba(255, 255, 255, 0.6);
  padding: 1.25rem;
  border-radius: 16px;
  border-left: 4px solid #3b82f6;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.history-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.8);
}

.history-item.latest {
  border-left-color: #10b981;
  background: rgba(16, 185, 129, 0.05);
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.1);
}

.history-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.history-info {
  flex: 1;
}

.lottery-type {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.type-icon {
  font-size: 1.1rem;
}

.type-name {
  font-weight: 600;
  color: #374151;
  font-size: 1rem;
}

.latest-badge {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  animation: pulse 2s infinite;
}

.timestamp {
  font-size: 0.8rem;
  color: #6b7280;
  background: rgba(229, 231, 235, 0.5);
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  display: inline-block;
}

.history-numbers {
  flex-shrink: 0;
}

.numbers-grid {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.number-chip {
  padding: 0.4rem 0.6rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  color: white;
  min-width: 28px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  animation: chipReveal 0.5s ease-out forwards;
  opacity: 0;
  transform: scale(0.8);
}

.number-chip:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.number-chip.red {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.number-chip.blue {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.history-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.action-btn {
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
  min-height: 32px;
}

/* Confirmation Dialog */
.confirm-dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.confirm-dialog {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

.dialog-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.dialog-icon {
  font-size: 2rem;
}

.dialog-header h4 {
  margin: 0;
  color: #374151;
  font-size: 1.25rem;
  font-weight: 700;
}

.dialog-message {
  color: #6b7280;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.dialog-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
}

/* Custom scrollbar */
.history-list::-webkit-scrollbar {
  width: 6px;
}

.history-list::-webkit-scrollbar-track {
  background: rgba(241, 241, 241, 0.5);
  border-radius: 3px;
}

.history-list::-webkit-scrollbar-thumb {
  background: rgba(193, 193, 193, 0.7);
  border-radius: 3px;
}

.history-list::-webkit-scrollbar-thumb:hover {
  background: rgba(168, 168, 168, 0.8);
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

@keyframes chipReveal {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* History item transitions */
.history-item-enter-active,
.history-item-leave-active {
  transition: all 0.5s ease;
}

.history-item-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.history-item-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.number-chip-enter-active,
.number-chip-leave-active {
  transition: all 0.3s ease;
}

.number-chip-enter-from {
  opacity: 0;
  transform: scale(0.5);
}

.number-chip-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

/* Responsive design */
@media (max-width: 768px) {
  .history-main {
    flex-direction: column;
    align-items: stretch;
  }
  
  .numbers-grid {
    justify-content: center;
  }
  
  .history-actions {
    justify-content: center;
  }
  
  .header-actions {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
  
  .history-stats {
    justify-content: center;
  }
  
  .confirm-dialog {
    padding: 1.5rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .history-header h3 {
    background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .stat-text {
    color: #93c5fd;
  }
  
  .history-item {
    background: rgba(31, 41, 55, 0.6);
    border: 1px solid rgba(75, 85, 99, 0.3);
  }
  
  .history-item:hover {
    background: rgba(55, 65, 81, 0.8);
  }
  
  .type-name {
    color: #f9fafb;
  }
  
  .timestamp {
    color: #d1d5db;
    background: rgba(75, 85, 99, 0.5);
  }
  
  .confirm-dialog {
    background: #1f2937;
    color: #f9fafb;
  }
  
  .dialog-header h4 {
    color: #f9fafb;
  }
  
  .dialog-message {
    color: #d1d5db;
  }
}
</style>

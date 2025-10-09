import { ref, computed } from 'vue';
import type { PredictionRecord } from '../lottery/types';

// 历史记录状态管理
const predictionHistory = ref<PredictionRecord[]>([]);

// 最大历史记录数量
const MAX_HISTORY_ITEMS = 10;

// 添加到历史记录
export function addToHistory(record: PredictionRecord) {
  predictionHistory.value.unshift(record);
  
  // 限制历史记录数量
  if (predictionHistory.value.length > MAX_HISTORY_ITEMS) {
    predictionHistory.value = predictionHistory.value.slice(0, MAX_HISTORY_ITEMS);
  }
}

// 清空历史记录
export function clearHistory() {
  predictionHistory.value = [];
}

// 获取历史记录
export function getHistory() {
  return predictionHistory;
}

// 历史记录数量
export const historyCount = computed(() => predictionHistory.value.length);

// 组合式API
export function usePredictionHistory() {
  return {
    predictionHistory,
    addToHistory,
    clearHistory,
    historyCount
  };
}

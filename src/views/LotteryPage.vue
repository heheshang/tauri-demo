<template>
  <div class="lottery-page">
    <!-- 彩票类型选择 -->
    <LotteryTypeSelector
      :selectedLotteryType="selectedLotteryType"
      @select="selectLotteryType"
    />

    <!-- 预测控制区 -->
    <PredictionButton
      :loading="isPredicting"
      :disabled="!currentLottery"
      @predict="predictLottery"
    />

    <!-- 预测结果显示 -->
    <PredictionResult
      v-if="predictionResult"
      :result="predictionResult"
      :regular-numbers="predictionData.regularNumbers"
      :special-numbers="predictionData.specialNumbers"
      :lottery-name="predictionData.lotteryName"
      @regenerate="predictLottery"
    />

    <!-- 预测历史 -->
    <HistoryList
      :history="predictionHistory"
      @clear="clearHistory"
      @useNumbers="useNumbersFromHistory"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { lotteryTypes } from '../modules/lottery/types';
import { PredictionService } from '../modules/lottery/prediction';
import { usePredictionHistory } from '../modules/history/store';
import LotteryTypeSelector from '../components/LotteryTypeSelector.vue';
import PredictionButton from '../components/PredictionButton.vue';
import PredictionResult from '../components/PredictionResult.vue';
import HistoryList from '../components/HistoryList.vue';

// 彩票预测相关状态
const selectedLotteryType = ref("double-color");
const predictionResult = ref("");
const isPredicting = ref(false);
const { predictionHistory, addToHistory, clearHistory } = usePredictionHistory();

// 当前选中的彩票类型配置
const currentLottery = computed(() => 
  lotteryTypes.find(type => type.id === selectedLotteryType.value)
);

// 预测结果数据
const predictionData = ref<{
  regularNumbers: number[];
  specialNumbers: number[];
  lotteryName: string;
}>({
  regularNumbers: [],
  specialNumbers: [],
  lotteryName: ''
});

// 执行彩票预测
async function predictLottery() {
  if (!currentLottery.value) return;
  
  isPredicting.value = true;
  predictionResult.value = "";
  
  try {
    const result = await PredictionService.predictLottery(currentLottery.value!);
    predictionResult.value = result.formatted;
    
    // 更新预测结果数据
    predictionData.value = {
      regularNumbers: result.regularNumbers,
      specialNumbers: result.specialNumbers,
      lotteryName: currentLottery.value!.name
    };
    
    // 添加到历史记录
    addToHistory({
      type: currentLottery.value!.name,
      numbers: [...result.regularNumbers, ...result.specialNumbers],
      timestamp: new Date().toLocaleString('zh-CN')
    });
  } catch (error) {
    console.error('预测失败:', error);
    predictionResult.value = '预测失败，请重试';
  } finally {
    isPredicting.value = false;
  }
}

// 选择彩票类型
function selectLotteryType(typeId: string) {
  selectedLotteryType.value = typeId;
}

// 使用历史号码
function useNumbersFromHistory(numbers: number[]) {
  // 这里可以实现使用历史号码的逻辑
  console.log('使用历史号码:', numbers);
}
</script>

<style scoped>
.lottery-page {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  width: 100%;
}
</style>

import { PredictionRecord } from './types';

export class HistoryService {
  private static readonly STORAGE_KEY = 'lottery-prediction-history';
  private static readonly MAX_HISTORY_ITEMS = 10;

  // 获取历史记录
  static getHistory(): PredictionRecord[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load history from localStorage:', error);
      return [];
    }
  }

  // 保存历史记录
  static saveHistory(history: PredictionRecord[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Failed to save history to localStorage:', error);
    }
  }

  // 添加预测记录
  static addRecord(record: Omit<PredictionRecord, 'timestamp'>): void {
    const history = this.getHistory();
    const newRecord: PredictionRecord = {
      ...record,
      timestamp: new Date().toLocaleString('zh-CN')
    };

    history.unshift(newRecord);

    // 限制历史记录数量
    if (history.length > this.MAX_HISTORY_ITEMS) {
      history.length = this.MAX_HISTORY_ITEMS;
    }

    this.saveHistory(history);
  }

  // 清空历史记录
  static clearHistory(): void {
    this.saveHistory([]);
  }

  // 删除特定记录
  static deleteRecord(index: number): void {
    const history = this.getHistory();
    if (index >= 0 && index < history.length) {
      history.splice(index, 1);
      this.saveHistory(history);
    }
  }

  // 获取历史记录统计
  static getStatistics() {
    const history = this.getHistory();
    const typeCount = history.reduce((acc, record) => {
      acc[record.type] = (acc[record.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalPredictions: history.length,
      typeCount,
      lastPrediction: history[0]?.timestamp || null
    };
  }
}

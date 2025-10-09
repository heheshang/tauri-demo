import type { LotteryType, PredictionResult } from './types';

export class PredictionService {
  // 生成随机数
  private static generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // 生成不重复的随机数数组
  private static generateUniqueNumbers(count: number, min: number, max: number): number[] {
    const numbers: number[] = [];
    while (numbers.length < count) {
      const num = this.generateRandomNumber(min, max);
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    return numbers.sort((a, b) => a - b);
  }

  // 执行彩票预测
  static async predictLottery(lottery: LotteryType): Promise<PredictionResult> {
    // 模拟预测延迟
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 生成普通号码
    const regularNumbers = this.generateUniqueNumbers(
      lottery.numbers,
      1,
      lottery.maxNumber
    );

    // 生成特别号码（如果有）
    const specialNumbers = lottery.specialNumbers > 0
      ? this.generateUniqueNumbers(
          lottery.specialNumbers,
          1,
          lottery.specialMax
        )
      : [];

    // 格式化预测结果
    let formatted = `${lottery.name}预测结果：\n`;
    formatted += `红球：${this.formatNumbers(regularNumbers)}`;

    if (specialNumbers.length > 0) {
      formatted += `\n蓝球：${this.formatNumbers(specialNumbers)}`;
    }

    return {
      regularNumbers,
      specialNumbers,
      formatted
    };
  }

  // 格式化号码显示
  static formatNumbers(numbers: number[]): string {
    return numbers.map(n => n.toString().padStart(2, '0')).join(', ');
  }
}

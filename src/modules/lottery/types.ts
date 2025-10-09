export interface LotteryType {
  id: string;
  name: string;
  numbers: number;
  specialNumbers: number;
  maxNumber: number;
  specialMax: number;
}

export const lotteryTypes: LotteryType[] = [
  { id: "double-color", name: "双色球", numbers: 6, specialNumbers: 1, maxNumber: 33, specialMax: 16 },
  { id: "super-lotto", name: "大乐透", numbers: 5, specialNumbers: 2, maxNumber: 35, specialMax: 12 },
  { id: "welfare-3d", name: "福彩3D", numbers: 3, specialNumbers: 0, maxNumber: 9, specialMax: 0 },
  { id: "arrange-5", name: "排列5", numbers: 5, specialNumbers: 0, maxNumber: 9, specialMax: 0 },
];

export interface PredictionResult {
  regularNumbers: number[];
  specialNumbers: number[];
  formatted: string;
}

export interface PredictionRecord {
  type: string;
  numbers: number[];
  timestamp: string;
}

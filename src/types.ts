export type Difficulty = 'Easy' | 'Medium' | 'Advanced';

export type MaterialItem = {
  id: string;
  name: string;
  quantity: string;
};

export type CraftProject = {
  id: string;
  title: string;
  time: string;
  difficulty: Difficulty;
  estimatedCost: number;
  image: number;
  summary: string;
  steps: string[];
  materials: MaterialItem[];
};

export type ShoppingList = {
  id: string;
  projectId?: string;
  title: string;
  image: number;
  items: Array<MaterialItem & { checked: boolean }>;
};

export type InventoryItem = {
  id: string;
  name: string;
  initialQuantity: number;
  remainingQuantity: number;
  unit: string;
  price?: number;
};

export type TimerHistoryItem = {
  id: string;
  date: string;
  minutes: number;
};

export type Tool = {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  popular?: boolean;
};

export const TOOLS: Tool[] = [
  { slug: "currency-converter", name: "Currency Converter", description: "Convert between 150+ world currencies with real-time exchange rates.", category: "Finance", icon: "💱", popular: true },
  { slug: "unit-converter", name: "Unit Converter", description: "Convert length, weight, and volume between metric and imperial.", category: "Utilities", icon: "📏", popular: true },
  { slug: "budget-calculator", name: "Budget Calculator", description: "Track income vs expenses with instant balance and chart.", category: "Finance", icon: "💰", popular: true },
  { slug: "distance-calculator", name: "Distance Calculator", description: "Calculate distance between any two cities worldwide.", category: "Travel", icon: "🌍" },
  { slug: "text-tools", name: "Text Tools", description: "Word & character counter, case converter and more.", category: "Writing", icon: "✍️", popular: true },
];

export const DEMO_INITIAL = { birds: 250, eggs: 148, feed: 380, income: 2400, expenses: 1600 };
export function demoProfit(income: number, expenses: number) {
  return income - expenses;
}
export function consumeDemoFeed(stock: number, amount: number) {
  return Number.isFinite(amount) && amount > 0 && amount <= stock ? stock - amount : stock;
}

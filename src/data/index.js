export const stats = [
  { id: '1', label: 'Total Balance', value: '$84,291', change: '+12.4%', up: true, color: '#5B8DEF', soft: 'rgba(91,141,239,0.12)' },
  { id: '2', label: 'Monthly Income', value: '$9,540', change: '+3.2%', up: true, color: '#22C55E', soft: 'rgba(34,197,94,0.12)' },
  { id: '3', label: 'Monthly Spend', value: '$3,812', change: '+8.1%', up: false, color: '#F59E0B', soft: 'rgba(245,158,11,0.12)' },
  { id: '4', label: 'Investments', value: '$41,670', change: '+6.9%', up: true, color: '#7C3AED', soft: 'rgba(124,58,237,0.12)' },
];

export const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  income: [7200, 8100, 7800, 9000, 8500, 9200, 8800, 9400, 9100, 9540],
  expenses: [3200, 3500, 3100, 3800, 3400, 3700, 3600, 3900, 3800, 3812],
};

export const activities = [
  { id: '1', title: 'Salary — Infosys', subtitle: 'April 1 · Direct deposit', amount: '+$2,840', positive: true, icon: '💼', category: 'Income' },
  { id: '2', title: 'Swiggy · Food Delivery', subtitle: 'Apr 19 · 10:22am', amount: '-$12', positive: false, icon: '🍔', category: 'Food' },
  { id: '3', title: 'Netflix Subscription', subtitle: 'Apr 18 · Auto-debit', amount: '-$15', positive: false, icon: '🎬', category: 'Entertainment' },
  { id: '4', title: 'Freelance Payment', subtitle: 'Apr 17 · 3:45pm', amount: '+$520', positive: true, icon: '💻', category: 'Income' },
  { id: '5', title: 'HDFC Credit Card', subtitle: 'Apr 15 · Bill payment', amount: '-$340', positive: false, icon: '💳', category: 'Finance' },
  { id: '6', title: 'Amazon Purchase', subtitle: 'Apr 14 · 2:10pm', amount: '-$89', positive: false, icon: '📦', category: 'Shopping' },
  { id: '7', title: 'Dividend Income', subtitle: 'Apr 12 · Portfolio', amount: '+$210', positive: true, icon: '📈', category: 'Investment' },
  { id: '8', title: 'Electricity Bill', subtitle: 'Apr 10 · Auto-debit', amount: '-$58', positive: false, icon: '⚡', category: 'Utilities' },
];

export const budgets = [
  { id: '1', label: 'Housing', spent: 1440, total: 2000, color: '#5B8DEF' },
  { id: '2', label: 'Food & Dining', spent: 580, total: 1000, color: '#22C55E' },
  { id: '3', label: 'Transport', spent: 249, total: 300, color: '#F59E0B' },
  { id: '4', label: 'Entertainment', spent: 76, total: 200, color: '#7C3AED' },
  { id: '5', label: 'Healthcare', spent: 120, total: 300, color: '#EF4444' },
];

export const portfolio = [
  { id: '1', name: 'Apple Inc.', ticker: 'AAPL', shares: 12, price: '$189.50', change: '+2.3%', up: true, value: '$2,274', color: '#5B8DEF' },
  { id: '2', name: 'Tesla', ticker: 'TSLA', shares: 5, price: '$248.20', change: '-1.1%', up: false, value: '$1,241', color: '#EF4444' },
  { id: '3', name: 'NVIDIA', ticker: 'NVDA', shares: 8, price: '$495.40', change: '+4.7%', up: true, value: '$3,963', color: '#22C55E' },
  { id: '4', name: 'Microsoft', ticker: 'MSFT', shares: 6, price: '$378.90', change: '+1.2%', up: true, value: '$2,273', color: '#7C3AED' },
  { id: '5', name: 'Amazon', ticker: 'AMZN', shares: 10, price: '$182.30', change: '-0.8%', up: false, value: '$1,823', color: '#F59E0B' },
];

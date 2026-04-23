# FinFlow — React Native Financial Dashboard

A production-grade financial dashboard app built with React Native + Expo.

## Screens

| Screen | Description |
|--------|-------------|
| **Login / Signup** | Animated logo entrance, email/password form, social login buttons, tab toggle |
| **Dashboard** | Balance hero, stat cards, cash flow line chart, donut chart, recent activity |
| **Portfolio** | Holdings list with allocation bar, performance summary, P&L breakdown |
| **Activity** | Searchable, filterable transaction history with money-in/out summary |
| **Budget** | Animated progress bars per category, month selector, budget insights |
| **Profile** | User info, account settings, toggle switches, sign out |
| **Send Money** | 4-step flow: Recipient → Amount → Review → Done. Quick amounts, contact search |
| **Notifications** | Grouped feed (Today/Yesterday/Earlier), read/unread states, filter tabs, dismiss |
| **Stock Detail** | Interactive sparkline with range selector, position summary, key stats, news |

## Tech Stack

- **React Native** 0.73 + **Expo** 50
- **React Navigation** v6 (Bottom Tabs + Stack)
- **react-native-svg** — custom line chart & donut chart (no chart library dependency)
- **React Native Animated API** — staggered card entrances, animated progress bars
- **Custom bottom tab bar** with active state indicator

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start Expo
npx expo start

# 3. Open on device
# - Press 'a' for Android emulator
# - Press 'i' for iOS simulator  
# - Scan QR with Expo Go app on physical device
```

## Project Structure

```
FinFlowApp/
├── App.js                          # Root entry, NavigationContainer
├── src/
│   ├── theme/index.js              # Colors, spacing, typography tokens
│   ├── data/index.js               # Mock data (stats, portfolio, activity, budgets)
│   ├── components/
│   │   ├── Card.js                 # Base card wrapper
│   │   ├── StatCard.js             # Animated KPI card
│   │   ├── LineChart.js            # SVG line chart (income vs expenses)
│   │   └── DonutChart.js           # SVG donut chart (spending breakdown)
│   ├── screens/
│   │   ├── DashboardScreen.js      # Home screen
│   │   ├── PortfolioScreen.js      # Holdings & performance
│   │   ├── ActivityScreen.js       # Transactions with search/filter
│   │   ├── BudgetScreen.js         # Budget goals with animated bars
│   │   └── ProfileScreen.js        # Settings, toggles, user info
│   └── navigation/
│       └── BottomTabNavigator.js   # Custom tab bar
```

## Design System

- **Dark theme** — `#0D0F14` background, `#161921` surfaces
- **Accent** — `#5B8DEF` blue primary
- **Semantic colors** — green (positive), red (negative), amber (warning), purple (investments)
- **Monospace values** — all financial figures use `Courier New` for alignment
- **Consistent spacing** — 4/8/12/16/20/28px scale
- **Border radius** — 8/12/16/24px scale

## Customization

Replace mock data in `src/data/index.js` with your API calls.
All design tokens are in `src/theme/index.js` — change `colors.accent` to rebrand.

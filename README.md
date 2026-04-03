# Finance Dashboard

A simple dashboard to track your spending and income.

## What it does

- Shows your total balance, income, and expenses
- Displays monthly spending trends
- Shows what categories you spend the most on
- Let's you add and delete transactions
- Search and filter your transactions
- Switch between Viewer and Admin modes
- Dark mode support
- Saves everything automatically

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the app:
```bash
npx vite
```

3. Open http://localhost:5173 in your browser

## How to use it

**Dashboard** - See your financial overview and charts

**Transactions** - View all transactions, add new ones (as Admin), delete them

**Insights** - Get insights about your spending patterns

**Role Selector** (top right) - Switch between Viewer and Admin
- Viewer: Read-only access
- Admin: Can add and delete transactions

**Dark Mode** (moon icon) - Toggle between light and dark theme

## What's inside

```
src/
├── components/      - React components
├── context/         - State management
├── App.jsx
└── main.jsx
```

## Tech used

- React 18
- Vite
- Tailwind CSS
- Recharts (charts)
- Lucide React (icons)

## Sample data

The app comes with 15 sample transactions. You can add more or delete them using Admin mode.

## Important notes

- Data is stored in your browser only (localStorage)
- Data won't sync across browsers or devices
- Clearing your browser cache will delete the data
- This is frontend-only, no backend

## Build for production

```bash
npm run build
```

Creates a `dist` folder ready to deploy.


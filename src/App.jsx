import './App.css'
import './index.css'
import { FinanceProvider } from './context/FinanceContext'
import { Dashboard } from './components/Dashboard'
import { TransactionList } from './components/TransactionList'
import { Insights } from './components/Insights'
import { RoleSelector } from './components/RoleSelector'
import { ThemeToggle } from './components/ThemeToggle'
import { CreditCard } from 'lucide-react'
import { useState } from 'react'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <FinanceProvider>
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        {/* Header */}
        <header style={{ backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ padding: '0.5rem', backgroundColor: '#2563eb', borderRadius: '0.5rem', color: 'white' }}>
                <CreditCard size={24} />
              </div>
              <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827' }}>Finance Dashboard</h1>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <RoleSelector />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
            <nav style={{ display: 'flex', gap: '2rem' }}>
              <button
                onClick={() => setActiveTab('dashboard')}
                style={{
                  padding: '1rem 0.25rem',
                  borderBottom: activeTab === 'dashboard' ? '2px solid #3b82f6' : '2px solid transparent',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  color: activeTab === 'dashboard' ? '#2563eb' : '#6b7280',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('transactions')}
                style={{
                  padding: '1rem 0.25rem',
                  borderBottom: activeTab === 'transactions' ? '2px solid #3b82f6' : '2px solid transparent',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  color: activeTab === 'transactions' ? '#2563eb' : '#6b7280',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Transactions
              </button>
              <button
                onClick={() => setActiveTab('insights')}
                style={{
                  padding: '1rem 0.25rem',
                  borderBottom: activeTab === 'insights' ? '2px solid #3b82f6' : '2px solid transparent',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  color: activeTab === 'insights' ? '#2563eb' : '#6b7280',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Insights
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem' }}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && <TransactionList />}
          {activeTab === 'insights' && <Insights />}
        </main>

        {/* Footer */}
        <footer style={{ backgroundColor: '#fff', borderTop: '1px solid #e5e7eb', marginTop: '3rem' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem', textAlign: 'center', color: '#6b7280' }}>
            <p>&copy; 2024 Finance Dashboard. Built with React & Tailwind CSS.</p>
          </div>
        </footer>
      </div>
    </FinanceProvider>
  )
}

export default App

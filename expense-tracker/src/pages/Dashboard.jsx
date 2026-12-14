import { Wallet, TrendingUp, TrendingDown, Calendar } from 'lucide-react'
import SummaryCard from '../components/SummaryCard'

function Dashboard() {
  return (
    <div className="p-8">
      {/* 🔍 EXPLAIN: grid makes responsive card layout easy.
          grid-cols-1 = 1 column on mobile.
          md:grid-cols-2 = 2 columns on medium screens (≥768px).
          lg:grid-cols-4 = 4 columns on large screens (≥1024px). */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Balance"
          amount="$2,450.00"
          icon={Wallet}
          color="blue"
        />
        <SummaryCard
          title="Total Income"
          amount="$5,000.00"
          icon={TrendingUp}
          color="green"
        />
        <SummaryCard
          title="Total Expenses"
          amount="$2,550.00"
          icon={TrendingDown}
          color="red"
        />
        <SummaryCard
          title="Monthly Spending"
          amount="$1,200.00"
          icon={Calendar}
          color="purple"
        />
      </div>
    </div>
  )
}

export default Dashboard
import { Receipt } from 'lucide-react'

function TransactionTable({ transactions = [] }) {

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="p-3 bg-gray-100 rounded-full mb-3">
            <Receipt className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-base font-medium text-gray-700">
            No transactions yet
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Add your first transaction using the form above.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <p className="text-sm text-gray-600">
        {transactions.length} transaction(s) — table coming in Milestone 5.
      </p>
    </div>
  )
}

export default TransactionTable
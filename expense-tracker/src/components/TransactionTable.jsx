import { Receipt, Trash2 } from 'lucide-react'

// 🔍 EXPLAIN: Helper to format numbers as currency.
// Intl.NumberFormat is a built-in browser API — no library needed.
const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)

function TransactionTable({ transactions = [], onDeleteTransaction }) {
  // 🔍 EXPLAIN: Empty state — same pattern as before.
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
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* 🔍 EXPLAIN: overflow-x-auto makes the table scroll horizontally on mobile
          instead of breaking the layout. Essential for responsive tables. */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Description</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Category</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Type</th>
              <th className="text-right px-6 py-3 font-medium text-gray-500">Amount</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Date</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {/* 🔍 EXPLAIN: .map() creates one <tr> per transaction.
                The `key={tx.id}` is CRITICAL — React uses it to identify rows. */}
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-800">
                  {tx.description}
                </td>

                <td className="px-6 py-4">
                  {/* 🔍 EXPLAIN: Category badge — grey pill. */}
                  <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-700
                                   rounded-md text-xs font-medium">
                    {tx.category}
                  </span>
                </td>

                <td className="px-6 py-4">
                  {/* 🔍 EXPLAIN: Type badge — green for income, red for expense.
                      We use template literals to conditionally apply color classes. */}
                  <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium ${
                    tx.type === 'income'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {tx.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </td>

                <td className={`px-6 py-4 text-right font-semibold ${
                  tx.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {/* 🔍 EXPLAIN: Show + or - sign based on type. */}
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </td>

                <td className="px-6 py-4 text-gray-500">
                  {new Date(tx.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>

                <td className="px-6 py-4 text-right">
                  {/* 🔍 EXPLAIN: Delete button — calls the parent's callback.
                      We pass tx.id so the parent knows WHICH transaction to remove. */}
                  <button
                    onClick={() => onDeleteTransaction(tx.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50
                               rounded-lg transition-colors"
                    aria-label={`Delete ${tx.description}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionTable
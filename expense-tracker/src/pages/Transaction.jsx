import { useState } from 'react'
import TransactionForm from '../components/TransactionForm'
import TransactionTable from '../components/TransactionTable'

function Transactions() {
  // 🔍 EXPLAIN: This is where transactions LIVE for now.
  // Starts as an empty array. Every time the form submits,
  // we ADD one item to the END of this array using spread syntax.
  const [transactions, setTransactions] = useState([])

  // 🔍 EXPLAIN: This function is passed to TransactionForm as a prop.
  // When the form calls onAddTransaction(newTx), this runs.
  function handleAddTransaction(newTransaction) {
    // 🔍 EXPLAIN: `prev` is the previous array (React passes it automatically).
    // `[...prev, newTransaction]` creates a NEW array = old items + new one.
    // ⚠️ NEVER do `transactions.push(newTransaction)` — that mutates the array,
    // and React won't detect the change. Always create a NEW array.
    setTransactions((prev) => [...prev, newTransaction])
  }

  return (
    <div className="p-8 space-y-6">
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionTable transactions={transactions} />
    </div>
  )
}

export default Transactions
import { useState } from 'react'
import TransactionForm from '../components/TransactionForm'
import TransactionTable from '../components/TransactionTable'

function Transactions() {
  const [transactions, setTransactions] = useState([])

  function handleAddTransaction(newTransaction) {
    setTransactions((prev) => [...prev, newTransaction])
  }

  // 🔍 EXPLAIN: To delete, we filter OUT the transaction with the given id.
  // `filter` returns a NEW array containing only items where the condition is true.
  // The condition `t.id !== id` means: "keep everything EXCEPT the one we're deleting."
  function handleDeleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionTable
        transactions={transactions}
        onDeleteTransaction={handleDeleteTransaction}
      />
    </div>
  )
}

export default Transactions
import { useState } from 'react'
import TransactionForm from '../components/TransactionForm'
import TransactionTable from '../components/TransactionTable'

function Transactions() {
  const [transactions, setTransactions] = useState([])

  function handleAddTransaction(newTransaction) {
    setTransactions((previous) => [...previous, newTransaction])
  }

  function handleDeleteTransaction(id) {
    setTransactions((previous) => previous.filter((transaction) => transaction.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionTable transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />
    </div>
  )
}

export default Transactions

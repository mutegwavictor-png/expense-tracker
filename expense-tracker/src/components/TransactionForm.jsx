import { useState } from 'react'

function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [type, setType] = useState('expense')
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0])

  function handleSubmit(event) {
    event.preventDefault()

    const numericAmount = Number(amount)
    if (!description.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) return

    onAddTransaction({
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: numericAmount,
      category,
      type,
      date,
    })

    setDescription('')
    setAmount('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Add Transaction</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description"
          className="border border-gray-300 rounded-lg px-3 py-2"
          required
        />
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="Amount"
          className="border border-gray-300 rounded-lg px-3 py-2"
          required
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="border border-gray-300 rounded-lg px-3 py-2">
          <option>Food</option>
          <option>Transport</option>
          <option>Housing</option>
          <option>Entertainment</option>
          <option>Salary</option>
          <option>Other</option>
        </select>
        <select value={type} onChange={(event) => setType(event.target.value)} className="border border-gray-300 rounded-lg px-3 py-2">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className="border border-gray-300 rounded-lg px-3 py-2" required />
      </div>
      <button type="submit" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg">
        Add Transaction
      </button>
    </form>
  )
}

export default TransactionForm

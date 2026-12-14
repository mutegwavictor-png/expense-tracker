import { useState } from 'react'
import { Plus } from 'lucide-react'

function TransactionForm ({ onAddTransaction }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(newDate().toISOString().split('T')[0])

  const categories = [
    'food',
    'transport',
    'shopping',
    'bills',
    'Entertainment',
    'Health',
    'Salary',
    'other'
  ]

  function handleSubmit (e) {
    if (!description.trim() || !amount || Number(amount) <= 0) {
      alert('please fill in a description')
    }
    onAddTransaction({
      id: Date.now(),
      description: description.trim(),
      amountz: Number(amount),
      type,
      category,
      date
    })
    setDescription('')
    setAmount('')
  }

  return (
    <div className='bg-white rounded-xl border border-gray-200 p-6 shadow-sm'>
      <h3 className='text-lg font-semibold text-gray-800 mb-4'>
        AddTransaction
      </h3>
      <form className='space-y-4' onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            description
          </label>
          <input
            type='text'
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder='e.g. Grocery shopping'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-blue-500 focus:border-transparent'
          />
        </div>
        {/* amount */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Amount
          </label>
          <input
            type='number'
            step='0.01'
            min='0'
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder='0.00'
            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-sm  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>
        {/* type */}
        <div>
          <label className='block tet-sm font-medium text-gray-700 mb-1'>
            Type
          </label>
          <select className='w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-blue-500 focus:border-transparent'>
            <option value='expense'>Expense</option>
            <option value='income'>Income</option>
          </select>
        </div>
        {/* category */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Category
          </label>
          <select className='w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-blue-500 focus:border-transparent'>
            {categories.map((cat)=>(
                <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
        {/* date */}
        <label className='block text-sm font-medium text-gray-700 mb-1'>
            Date
        </label>
        <input
            type='date'
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className='w-full px-3 py-2 boder boder-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        />
        {/* submit-button */}
        <div className='lg:col-span-5 flex justify-end'>
            <button 
                type='submit'
                className='inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700'
            >
                <Plus className='w-4 h-4'/>
                AddTransaction
            </button>
        </div>
      </form>
    </div>
  )
}

export default TransactionForm

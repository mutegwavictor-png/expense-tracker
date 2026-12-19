import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'

function App () {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className='flex min-h-screen bg-gray-50'>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className='flex-1 flex flex-col'>
        <Navbar activePage={activePage} />
        {activePage === 'dashboard' ? <Dashboard /> : <Transactions />}
      </div>
    </div>
  )
}

export default App
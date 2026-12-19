function Navbar({ activePage }) {
  const title = activePage === 'dashboard' ? 'Dashboard' : 'Transactions'

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
    </header>
  )
}

export default Navbar
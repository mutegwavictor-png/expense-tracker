function SummaryCard({ title, amount, icon: Icon, color }) {
  const colorStyles = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  const styles = colorStyles[color] || colorStyles.blue

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className={`text-2xl font-bold mt-2 ${styles.split(' ')[1]}`}>{amount}</p>
        </div>
        <div className={`p-3 rounded-lg ${styles}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}

export default SummaryCard
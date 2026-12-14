function SummaryCard({ title, amount, icon: Icon, color }){
    const colorStyle = {
        blue : {bg: 'bg-blue-50' , text: 'text-blue-600', iconBg: 'bg-blue-100'},
        green : {bg: 'bg-green-50' , text: 'text-green-600', iconBg: 'bg-green-100'},
        red : {bg: 'bg-red-50' , text: 'text-red-600', iconBg: 'bg-red-100'},
        purple : {bg: 'bg-purple-50' , text: 'text-purple-600', iconBg: 'bg-purple-100'},
    }

    const styles = colorStyle[color] || colorStyle.blue

    return(
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>
                    <p className={`text-2xl font-bold mt-2 ${style.text}`}>
                        {amount}
                    </p>
                </div>
                <div className={`p-3 rounded-lg ${styles.text}`}>
                    <Icon className='w-6 h-6 ${style.text}'/>
                </div>
            </div>
        </div>
    )
}

export default SummaryCard
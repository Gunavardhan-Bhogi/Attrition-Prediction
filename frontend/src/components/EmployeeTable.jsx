const EmployeeTable = ({ 
    currentEmployees, 
    filteredCount, 
    currentPage, 
    setCurrentPage, 
    itemsPerPage, 
    setItemsPerPage, 
    totalPages,
    indexOfFirstItem,
    indexOfLastItem
}) => {
    if (filteredCount === 0) {
        return <div className="p-8 text-center text-gray-500 bg-gray-50 rounded">No employees match your filters.</div>;
    }

    return (
        <>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="table-header">ID</th>
                            <th className="table-header">Dept</th>
                            <th className="table-header">Prediction</th>
                            <th className="table-header">Risk Score</th>
                            <th className="table-header">Analysis</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {currentEmployees.map((emp) => (
                            <tr key={emp._id} className="hover:bg-gray-50">
                                <td className="table-cell font-medium text-gray-900">{emp.employeeId}</td>
                                <td className="table-cell">{emp.dept}</td>
                                <td className="table-cell">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${emp.attritionPrediction === "Yes" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
                                        {emp.attritionPrediction}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className={`text-sm font-bold mr-2 ${emp.riskScore > 0.6 ? "text-red-600" : emp.riskScore > 0.3 ? "text-yellow-600" : "text-green-600"}`}>
                                            {(emp.riskScore * 100).toFixed(0)}%
                                        </span>
                                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full ${emp.riskScore > 0.6 ? "bg-red-600" : emp.riskScore > 0.3 ? "bg-yellow-500" : "bg-green-500"}`}
                                                style={{ width: `${emp.riskScore * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <ul className="list-disc pl-4 space-y-1">
                                        {emp.keyFactors && emp.keyFactors
                                            .filter(f => emp.attritionPrediction === "Yes" ? f.description.includes("Increases") : f.description.includes("Decreases"))
                                            .slice(0, 2)
                                            .map((f, i) => (
                                                <li key={i}><span className="font-medium">{f.feature}:</span> {f.value}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-4 px-2 space-y-2 md:space-y-0">
                <div className="flex items-center text-sm text-gray-600">
                    <span>Rows:</span>
                    <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} className="ml-2 border rounded px-2 py-1 bg-white">
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                </div>
                <span className="text-sm text-gray-600">
                    {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredCount)} of {filteredCount}
                </span>
                <div className="space-x-2">
                    <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-100">Prev</button>
                    <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-100">Next</button>
                </div>
            </div>
        </>
    );
};

export default EmployeeTable;
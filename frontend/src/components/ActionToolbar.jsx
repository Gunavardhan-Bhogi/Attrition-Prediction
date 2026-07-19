const ActionToolbar = ({ 
    searchTerm, setSearchTerm, 
    deptFilter, setDeptFilter, 
    statusFilter, setStatusFilter, 
    riskFilter, setRiskFilter, 
    departments, downloadPDF, handleDeleteData, employees 
}) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
            <h2 className="section-title mb-0">Employee Database</h2>
            
            <div className="flex flex-wrap gap-3 items-center">
                
                <input 
                    type="text" 
                    placeholder="Search ID..." 
                    className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

        
                <select className="border rounded px-3 py-2 text-sm bg-white" value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
                    {departments.map(dept => <option key={dept} value={dept}>{dept} Dept</option>)}
                </select>
                <select className="border rounded px-3 py-2 text-sm bg-white" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="All">All Status</option>
                    <option value="Yes">Leaving Only</option>
                    <option value="No">Staying Only</option>
                </select>
                <select className="border rounded px-3 py-2 text-sm bg-white" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
                    <option value="All">All Risk</option>
                    <option value="High">High Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="Low">Low Risk</option>
                </select>

                
                <button onClick={downloadPDF} className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
                    Report
                </button>

        
                {employees.length > 0 && (
                    <button 
                        onClick={handleDeleteData}
                        className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded transition-colors"
                        title="Clear All Data"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
};

export default ActionToolbar;
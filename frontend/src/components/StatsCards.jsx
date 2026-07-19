const StatsCards = ({ employees }) => {
    const total = employees.length;
    const leaving = employees.filter(e => e.attritionPrediction === "Yes").length;
    const rate = total > 0 ? ((leaving / total) * 100).toFixed(1) : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card-blue">
                <h3 className="card-label">Total Employees</h3>
                <p className="stat-number">{total}</p>
            </div>
            <div className="card-red">
                <h3 className="card-label">Predicted to Leave</h3>
                <p className="stat-number text-red-600">{leaving}</p>
            </div>
            <div className="card-yellow">
                <h3 className="card-label">Attrition Rate</h3>
                <p className="stat-number">{rate}%</p>
            </div>
        </div>
    );
};

export default StatsCards;
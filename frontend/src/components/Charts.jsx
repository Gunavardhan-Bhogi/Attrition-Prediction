import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Charts = ({ employees }) => {
    
    const deptData = employees.reduce((acc, curr) => {
        if (curr.attritionPrediction === "Yes") {
            const dept = acc.find(d => d.name === curr.dept);
            if (dept) dept.count += 1;
            else acc.push({ name: curr.dept, count: 1 });
        }
        return acc;
    }, []);

    
    const riskData = [
        { name: 'High Risk (>75%)', value: employees.filter(e => e.riskScore > 0.75).length },
        { name: 'Medium Risk (50-75%)', value: employees.filter(e => e.riskScore > 0.50 && e.riskScore <= 0.75).length },
        { name: 'Low Risk (<50%)', value: employees.filter(e => e.riskScore <= 0.50).length },
    ];

    const COLORS = ['#DC2626', '#F59E0B', '#10B981']; 

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Bar Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Attrition by Department</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={deptData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="count" name="Employees Leaving" fill="#3B82F6" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Risk Severity Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={riskData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                            label
                        >
                            {riskData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Charts;
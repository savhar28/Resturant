
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Food Cost", value: 45000 },
  { name: "Labor", value: 35000 },
  { name: "Rent", value: 20000 },
  { name: "Utilities", value: 8000 },
  { name: "Other", value: 5000 },
];

const COLORS = ["#EF4444", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

function CircularChart() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">Expense Breakdown</p>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={3}
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CircularChart;

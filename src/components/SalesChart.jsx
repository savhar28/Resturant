import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { hour: "9 AM", sales: 1500, cogs: 800, profit: 700 },
  { hour: "3 PM", sales: 12000, cogs: 7000, profit: 5000 },
  { hour: "7 PM", sales: 20000, cogs: 11000, profit: 9000 },
  { hour: "10 PM", sales: 13000, cogs: 7000, profit: 6000 },
];

function SalesChart() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">Hourly Sales vs COGS vs Profit</p>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <XAxis dataKey="hour" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sales" fill="#3B82F6" />   {/* Blue */}
          <Bar dataKey="cogs" fill="#EF4444" />    {/* Red */}
          <Bar dataKey="profit" fill="#10B981" />  {/* Green */}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesChart;

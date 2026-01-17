import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";

const breakdown = [
  { item: "Pizza", ingredients: 250, packaging: 30, labor: 120 },
  { item: "Burger", ingredients: 180, packaging: 20, labor: 100 },
  { item: "Pasta", ingredients: 220, packaging: 20, labor: 90 },
  { item: "Fries", ingredients: 100, packaging: 10, labor: 50 },
];

function CogsChart() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">COGS Breakdown per Item</p>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={breakdown}>
          <XAxis dataKey="item" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="ingredients" stackId="a" fill="#3B82F6" />
          <Bar dataKey="packaging" stackId="a" fill="#F59E0B" />
          <Bar dataKey="labor" stackId="a" fill="#8B5CF6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CogsChart;

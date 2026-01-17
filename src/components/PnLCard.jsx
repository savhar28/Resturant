import { BarChart, Bar, ResponsiveContainer } from "recharts";

const pnlData = [
  { month: "Jan", profit: 20000 },
  { month: "Feb", profit: 22000 },
  { month: "Mar", profit: 26000 },
  { month: "Apr", profit: 30000 },
  { month: "May", profit: 34500 },
];

function PnLCard() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">P&L Overview</p>

      <div className="text-sm">
        <p>Revenue: ₹1,60,000</p>
        <p>Expenses: ₹1,25,500</p>
        <p className="font-semibold mt-1">Net Profit: ₹34,500</p>
      </div>

      {/* MINI BAR GRAPH */}
      <div style={{ width: "100%", height: 90 }} className="mt-2">
        <ResponsiveContainer>
          <BarChart data={pnlData}>
            <Bar dataKey="profit" fill="#6366F1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button className="bg-gray-200 rounded text-gray-400 mt-3 px-3 py-1" disabled>
        View Report
      </button>
    </div>
  );
}

export default PnLCard;

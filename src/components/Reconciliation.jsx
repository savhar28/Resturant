import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const reconData = [
  { name: "POS", value: 52300 },
  { name: "Bank", value: 52000 },
  { name: "Cash", value: 12000 },
  { name: "Diff", value: 300 },
];

function Reconciliation() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">Daily Reconciliation</p>

      <p>POS Total: ₹52,300</p>
      <p>Bank Deposit: ₹52,000</p>
      <p>Cash Count: ₹12,000</p>
      <p className="text-red-600 font-semibold mt-1">Difference: ₹300</p>

      <div style={{ width: "100%", height: 120 }} className="mt-3">
        <ResponsiveContainer>
          <BarChart data={reconData}>
            <XAxis dataKey="name" stroke="#555" />
            <YAxis stroke="#555" />
            <Tooltip />
            <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Reconciliation;

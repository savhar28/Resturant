import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function SupplierBills() {
  const data = [
    { supplier: "FreshFoods", amount: 8250 },
    { supplier: "Global Beverages", amount: 14500 },
    { supplier: "Kitchen Supply Co.", amount: 7600 },
  ];

  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">Recent Supplier Bills</p>

      <div className="mb-2 text-sm">
        <p>FreshFoods — ₹8,250</p>
        <p>Global Beverages — ₹14,500</p>
        <p>Kitchen Supply Co. — ₹7,600</p>
      </div>

      <div className="w-full h-40 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart layout="vertical" data={data}>
            <XAxis type="number" />
            <YAxis dataKey="supplier" type="category" />
            <Tooltip />
            <Bar dataKey="amount" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SupplierBills;

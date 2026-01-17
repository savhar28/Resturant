import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const payrollBars = [
  { label: "Payroll", value: 35200 },
  { label: "Tips", value: 7800 },
  { label: "Hours", value: 48 * 500 }, // scaled hours for visibility
];

function PayrollSummary() {
  return (
    <div className="bg-white shadow p-4 rounded">
      <p className="font-semibold mb-2">Payroll & Tips Summary</p>

      <p>Payroll: ₹35,200</p>
      <p>Tips Pool: ₹7,800</p>
      <p>Hours Tracked: 48 hrs</p>

      <div style={{ width: "100%", height: 120 }} className="mt-3">
        <ResponsiveContainer>
          <BarChart data={payrollBars}>
            <XAxis dataKey="label" />
            <Tooltip />
            <Bar dataKey="value" fill="#10B981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PayrollSummary;

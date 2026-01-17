import TopCards from "./components/TopCards";
import SalesChart from "./components/SalesChart";
import CogsChart from "./components/CogsChart";
import PnLCard from "./components/PnLCard";
import Reconciliation from "./components/Reconciliation";
import SupplierBills from "./components/SupplierBills";
import PayrollSummary from "./components/PayrollSummary";
import CircularChart from "./components/CircularChart";

function App() {
  return (
    <div
      className="min-h-screen w-screen p-4"
      style={{
        background: "linear-gradient(135deg, #EEF2FF 0%, #DDE7FF 50%, #C7D9FF 100%)",
      }}
    >
      <header className="w-full bg-[#0D1B2A] text-white px-6 py-3 shadow-lg flex items-center justify-between rounded-md">
        {/* LEFT SIDE LOGO + TITLE */}
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo.png" // <--- add your logo here
            alt="Logo"
            className="w-10 h-10 object-cover rounded-full border border-white"
          />
          <h1 className="text-2xl font-bold tracking-wide">Spice Dine</h1>
        </div>

        {/* RIGHT SIDE NAME + PROFILE PIC */}
        <div className="flex items-center gap-3">
          <span className="text-lg font-medium">Rajesh</span>
          <img
            src="/profile.jpg" // <--- replace with your profile picture path
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-white object-cover"
          />
        </div>
      </header>

      <TopCards />

      <div className="grid grid-cols-3 gap-4 mt-4">
        <SalesChart />
        <CogsChart />
        <PnLCard />
      </div>

      <div className="grid grid-cols-4 gap-4 mt-4 pb-4">
        <Reconciliation />
        <SupplierBills />
        <PayrollSummary />
        <CircularChart />
      </div>
    </div>
  );
}

export default App;

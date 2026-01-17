function TopCards() {
  return (
    <div className="grid grid-cols-5 gap-4 mt-6">
      <div className="bg-white p-4 rounded shadow">
        <p className="text-gray-500">Today's Sales</p>
        <h2 className="text-2xl font-bold">₹52,300</h2>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <p className="text-gray-500">Net Profit</p>
        <h2 className="text-2xl font-bold">₹18,500</h2>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <p className="text-gray-500">COGS %</p>
        <h2 className="text-2xl font-bold">42%</h2>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <p className="text-gray-500">Inventory Alert</p>
        <h2 className="text-xl text-red-500 font-semibold">Low: Tomatoes</h2>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <p className="text-gray-500">Bills Due</p>
        <h2 className="text-xl font-bold">₹35,700</h2>
      </div>
    </div>
  );
}

export default TopCards;

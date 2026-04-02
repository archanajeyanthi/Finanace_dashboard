import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import "./App.css";

function App() {
  const [role, setRole] = useState("viewer");
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [transactions, setTransactions] = useState([
    { date: "2026-04-01", amount: 500, category: "Food", type: "expense" },
    { date: "2026-04-02", amount: 2000, category: "Salary", type: "income" },
    { date: "2026-04-03", amount: 300, category: "Travel", type: "expense" },
  ]);

  const [newData, setNewData] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // Add Transaction
  const handleAdd = (e) => {
    e.preventDefault();
    setTransactions([...transactions, { ...newData, amount: Number(newData.amount) }]);
    setNewData({ date: "", amount: "", category: "", type: "expense" });
    setShowForm(false);
  };

  // Filter
  const filteredData =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  // Chart Data
  const chartData = filteredData.map((t) => ({
    name: t.category,
    value: t.amount,
  }));

  return (
    <div className={dark ? "app dark" : "app"}>

      {/* Dark Mode */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>

      {/* Role */}
      <h2>Select Role</h2>
      <select onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <h1>Finance Dashboard</h1>

      {/* Cards */}
      <div className="card-container">
        <div className="card"><h3>Balance</h3><p>₹50,000</p></div>
        <div className="card"><h3>Income</h3><p>₹70,000</p></div>
        <div className="card"><h3>Expenses</h3><p>₹20,000</p></div>
      </div>

      {/* Admin Button */}
      {role === "admin" && (
        <button onClick={() => setShowForm(true)}>➕ Add Transaction</button>
      )}

      {/* Popup Form */}
      {showForm && (
        <div className="modal">
          <form className="form" onSubmit={handleAdd}>
            <h3>Add Transaction</h3>

            <input type="date"
              value={newData.date}
              onChange={(e) => setNewData({...newData, date: e.target.value})}
              required />

            <input type="number"
              placeholder="Amount"
              value={newData.amount}
              onChange={(e) => setNewData({...newData, amount: e.target.value})}
              required />

            <input type="text"
              placeholder="Category"
              value={newData.category}
              onChange={(e) => setNewData({...newData, category: e.target.value})}
              required />

            <select
              value={newData.type}
              onChange={(e) => setNewData({...newData, type: e.target.value})}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button type="submit">Add</button>
            <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        </div>
      )}

      {/* Chart */}
      <div className="chart-container">
  <h3>Spending Chart</h3>
  <PieChart width={300} height={300}>
    <Pie 
      data={chartData} 
      dataKey="value" 
      nameKey="name" 
      outerRadius={100} 
      label
    >
      <Cell fill="#4F46E5" />
      <Cell fill="#22C55E" />
      <Cell fill="#EF4444" />
    </Pie>
    <Tooltip />
  </PieChart>
</div>

      {/* Filter */}
      <h2>Transactions</h2>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t, i) => (
            <tr key={i}>
              <td>{t.date}</td>
              <td style={{ color: t.type === "expense" ? "red" : "green" }}>
                ₹{t.amount}
              </td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
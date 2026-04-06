import "../styles/dashboard.css";
import { useNavigate } from "react-router-dom";
function Dashboard({ role, setRole, transactions, theme, setTheme }) {
  const navigate = useNavigate();

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t) => {
    const amount = Number(t.amount) || 0;

    if (t.type === "income") {
      totalIncome += amount;
    } else {
      totalExpense += amount;
    }
  });
  const balance = totalIncome - totalExpense;
  let result = "";
  if (totalExpense > totalIncome) {
    result = "Spending is higher than income";
  } else if (totalIncome > totalExpense) {
    result = "You are saving money";
  } else {
    result = "Balanced finances";
  }

  return (
    <div className={`container ${theme}`}>
      {/* Navbar */}
      <div className="navbar">
        <h2>WealthFlow</h2>

        <select
          className="dropdown"
          value={role}
          onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        <button
          style={{
            position: "fixed",
            bottom: "70px", // sits just above the bottom nav
            right: "16px",
            zIndex: 200,
            background: theme === "dark" ? "#1a1d27" : "#1a1d27",
            color: theme === "dark" ? "#e8a838" : "#1a1d27",
            border: "1px solid #2a2d3a",
            borderRadius: "50%",
            width: "42px",
            height: "42px",
            fontSize: "1.2rem",
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          }}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "☀️" : "🌙"}{" "}
        </button>
      </div>

      {/* Main Content */}
      <div className="content">
        {/* Hero Card */}
        <div className="heroCard">
          <p>Total Balance</p>
          <h1>₹{balance}</h1>
          <span className="growth">{result}</span>
        </div>

        {/* Income + Expense */}
        <div className="row">
          <div className="incomeCard">
            <p>INCOME</p>
            <h3>₹{totalIncome}</h3>
          </div>

          <div className="expenseCard">
            <p>EXPENSES</p>
            <h3>₹{totalExpense}</h3>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="chartCard">
          <p>Balance Trend (Coming Soon)</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottomNav">
        <p onClick={() => navigate("/")}>Dashboard</p>
        <p onClick={() => navigate("/transactions")}>Transactions</p>
        <p onClick={() => navigate("/insights")}>Insights</p>
      </div>
    </div>
  );
}

export default Dashboard;

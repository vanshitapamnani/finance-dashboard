import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import "../styles/insights.css";

function Insights({ transactions, theme }) {
  const navigate = useNavigate();
  // instialising variables for calculations
  let totalIncome = 0;
  let totalExpense = 0;
  let categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "income") {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;

      //tracking category wise spending

      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  //highest spending category

  let highestCategory = "N/A";
  let max = 0;
  for (let cat in categoryMap) {
    if (categoryMap[cat] > max) {
      max = categoryMap[cat];
      highestCategory = cat;
    }
  }

  //monthly comparison
  const now = new Date();
  const currentMonth = now.getMonth();
  const prevMonth = currentMonth - 1;
  let currentExpense = 0;
  let prevExpense = 0;
  transactions.forEach((t) => {
    const month = new Date(t.date).getMonth();

    if (t.type === "expense") {
      if (month === currentMonth) currentExpense += t.amount;
      if (month === prevMonth) prevExpense += t.amount;
    }
  });

  //  results based on the expenses and income

  let result = "";
  if (totalExpense > totalIncome) {
    result = "You are spending more than you earn";
  } else if (totalIncome > totalExpense) {
    result = "Great! you are saving money";
  } else {
    result = "your income and expense are balanced";
  }

  return (
    <div className={`insight-container ${theme}`}>
      <div className="navbar">
        <h2>Insights</h2>
      </div>

      <div className="insight-content">
        <div className="card">
          <div className="box">
            <h3>Highest Spending Category</h3>
            <p>{highestCategory}</p>
          </div>

          {/* income section */}
          <div className="box">
            <h3>Total Income</h3>
            <p>{totalExpense} </p>
          </div>

          {/* Monthly Comparison */}
          <div className="box">
            <h3>Monthly Comparison</h3>
            <p>Current Month: ₹{currentExpense}</p>
            <p>Previous Month: ₹{prevExpense}</p>
          </div>

          {/* result */}
          <div className="box">
            <h3>Observation</h3>
            <p>{result}</p>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bottom-navBar">
        {/* <div className="bottomNav"> */}
        <p onClick={() => navigate("/")}>Dashboard</p>
        <p onClick={() => navigate("/transactions")}>Transactions</p>
        <p>Insights</p>
      </div>
    </div>
  );
}
export default Insights;

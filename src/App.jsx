import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { useEffect, useState } from "react";

function App() {
  //Dark mode state

  const [theme, setTheme] = useState("dark");
  // state intialisations
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("transactions"));
      return saved && saved.length > 0
        ? saved
        : [
            {
              id: 1,
              date: "2026-04-01",
              amount: 500,
              category: "Food",
              type: "expense",
            },
            {
              id: 2,
              date: "2026-04-02",
              amount: 2000,
              category: "Salary",
              type: "income",
            },
          ];
    } catch {
      return [
        {
          id: 1,
          date: "2026-04-01",
          amount: 500,
          category: "Food",
          type: "expense",
        },
        {
          id: 2,
          date: "2026-04-02",
          amount: 2000,
          category: "Salary",
          type: "income",
        },
      ];
    }
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "viewer";
  });

  useEffect(() => {
    localStorage.setItem("role", role);
  }, [role]);

  //loading data from local storage(using useEffect)
  // useEffect(() => {
  //   const savedData = JSON.parse(localStorage.getItem("transactions"));
  //   if (savedData && savedData.length > 0) {
  //     setTransactions(savedData);
  //   } else {
  //     setTransactions([
  //       {
  //         id: 1,
  //         date: "2026-04-01",
  //         amount: 500,
  //         category: "Food",
  //         type: "expense",
  //       },
  //       {
  //         id: 2,
  //         date: "2026-04-02",
  //         amount: 2000,
  //         category: "Salary",
  //         type: "income",
  //       },
  //     ]);
  //   }
  // }, []);
  // saving to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  //   useEffect(() => {
  //     const savedRole = localStorage.getItem("role");
  //     if (savedRole) {
  //       setRole(savedRole);
  //     }
  //   }, []);

  //   useEffect(() => {
  //     localStorage.setItem("role", role);
  //   }, [role]);

  //   useEffect(() => {
  //   localStorage.setItem("transactions", JSON.stringify(transactions));
  // }, [transactions]);

  return (
    <BrowserRouter>
      <div className="intro">
        <h1>Finance Dashboard</h1>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                transactions={transactions}
                role={role}
                setRole={setRole}
                theme={theme}
                setTheme={setTheme}
              />
            }
          />
          <Route
            path="/transactions"
            element={
              <Transactions
                transactions={transactions}
                role={role}
                setRole={setRole}
                setTransactions={setTransactions}
                theme={theme}
              />
            }
          />
          <Route
            path="/insights"
            element={<Insights transactions={transactions} theme={theme} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

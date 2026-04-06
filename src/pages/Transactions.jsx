import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import "../styles/transaction.css";

function Transactions({ transactions, setTransactions, role, theme }) {
  const navigate = useNavigate();
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortType, setSortType] = useState("");
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // Transaction (Admin)
  // const handleAdd = () => {
  //   if (!form.date || !form.amount || !form.category) return;

  //   const newTransaction = {
  //     id: Date.now(),
  //     ...form,
  //     amount: Number(form.amount),
  //   };

  //   setTransactions([...transactions, newTransaction]);

  //   // Reset form
  //   setForm({
  //     date: "",
  //     amount: "",
  //     category: "",
  //     type: "expense",
  //   });
  // };
  let filterData = [...transactions];
  filterData = filterData.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase()),
  );

  if (filterType !== "all") {
    filterData = filterData.filter((t) => t.type === filterType);
  }

  if (sortType === "amount") {
    filterData.sort((a, b) => a.amount - b.amount);
  }

  if (sortType === "date") {
    filterData.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  // delete function

  const handleDelete = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  // edit function
  const handleEdit = (t) => {
    setForm({
      date: t.date,
      amount: t.amount,
      category: t.category,
      type: t.type,
    });
    setEdit(t.id);
  };

  // Add function

  const handleAdd = () => {
    if (
      !form.date ||
      !form.amount ||
      !form.category ||
      Number(form.amount) <= 0
    ) {
      alert("Please fill all fields correctly");
      return;
    }

    if (edit) {
      const updated = transactions.map((t) =>
        t.id === edit
          ? {
              ...form,
              id: edit,
              amount: Number(form.amount),
            }
          : t,
      );

      setTransactions(updated);
      setEdit(null);
    } else {
      const newTransactions = {
        id: Date.now(),
        ...form,
        amount: Number(form.amount),
      };

      setTransactions([...transactions, newTransactions]);
    }

    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
  };

  return (
    <div className={`dashboard ${theme}`}>
      <div className="navbar">
        <h2>Transactions</h2>{" "}
      </div>
      <div className="content">
        <div className="controls">
          {/* filters */}
          <input
            type="text"
            placeholder="Search by Category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select onChange={(e) => setSortType(e.target.value)}>
            <option value="">Sort By</option>
            <option value="amount">Amount</option>
            <option value="date">Date</option>
          </select>
        </div>

        {/* Admin form  */}
        {role === "admin" && (
          <div className="form">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />

            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />

            <input
              type="text"
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />

            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button type="button" onClick={handleAdd}>
              {edit ? "Update" : "Add"}
            </button>
          </div>
        )}
        {filterData.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filterData.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>₹{t.amount}</td>
                  <td>{t.category}</td>
                  <td>{t.type}</td>
                  <td>
                    {role === "admin" && (
                      <>
                        <button onClick={() => handleEdit(t)}>Edit</button>
                        <button onClick={() => handleDelete(t.id)}>
                          Delete
                        </button>
                      </>
                    )}{" "}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/*  Bottom Navbar */}
      <div className="bottom-nav">
        {/* <div className="bottomNav"> */}
        <p onClick={() => navigate("/")}>Dashboard</p>
        <p>Transactions</p>
        <p onClick={() => navigate("/insights")}>Insights</p>
      </div>
    </div>
  );
}
export default Transactions;

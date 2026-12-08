
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses") || "[]");
  });

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0 || !date) {
      alert("Enter a valid amount and date");
      return;
    }

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      category,
      date,
      note
    };

    setExpenses([...expenses, newExpense]);

    setAmount("");
    setNote("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const total = expenses.reduce(
    (sum, item) => sum + item.amount, 0
  );

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <p>Manage your daily expenses easily.</p>

      <h2>Total Expenses: ₹{total}</h2>

      <form onSubmit={addExpense}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Bills</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={e => setNote(e.target.value)}
        />

        <button type="submit">Add Expense</button>
      </form>

      <h2>Your Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        expenses.map(item => (
          <div className="expense" key={item.id}>
            <span>
              ₹{item.amount} | {item.category} |
              {item.date} | {item.note}
            </span>

            <button onClick={() => deleteExpense(item.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;

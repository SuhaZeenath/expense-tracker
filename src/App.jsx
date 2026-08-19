import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  // Get expenses
  useEffect(() => {
    fetch("http://localhost:8081/expenses")
      .then((response) => response.json())
      .then((data) => setExpenses(data))
      .catch((error) => console.log(error));
  }, []);

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();

    const newExpense = {
      title,
      amount: Number(amount),
      category,
      description,
      date,
    };

    fetch("http://localhost:8081/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newExpense),
    })
      .then((response) => response.json())
      .then((data) => {
        setExpenses([...expenses, data]);

        setTitle("");
        setAmount("");
        setCategory("");
        setDescription("");
        setDate("");
      })
      .catch((error) => console.log(error));
  };

  // Delete expense
  const deleteExpense = (id) => {
    fetch(`http://localhost:8081/expenses/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setExpenses(expenses.filter((expense) => expense.id !== id));
      })
      .catch((error) => console.log(error));
  };

  const editExpense = (expense) => {
  const newTitle = prompt("Enter new title:", expense.title);
  const newAmount = prompt("Enter new amount:", expense.amount);
  const newCategory = prompt("Enter new category:", expense.category);
  const newDescription = prompt(
    "Enter new description:",
    expense.description
  );
  const newDate = prompt("Enter new date (YYYY-MM-DD):", expense.date);

  const updatedExpense = {
    title: newTitle,
    amount: Number(newAmount),
    category: newCategory,
    description: newDescription,
    date: newDate,
  };

  fetch(`http://localhost:8081/expenses/${expense.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedExpense),
  })
    .then((response) => response.json())
    .then((data) => {
      setExpenses(
        expenses.map((item) =>
          item.id === expense.id ? data : item
        )
      );
    })
    .catch((error) => console.log(error));
};
  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>


     <div className="summary">
  <div className="card">
    <h3>Total Expenses</h3>
    <p>
      ₹{expenses.reduce((total, expense) => total + expense.amount, 0)}
    </p>
  </div>

  <div className="card">
    <h3>Total Transactions</h3>
    <p>{expenses.length}</p>
  </div>
</div>

<h2>Expenses</h2>

{expenses.map((expense) => (
  <div className="expense" key={expense.id}>
    <h3>{expense.title}</h3>
    <p>Amount: ₹{expense.amount}</p>
    <p className="category">
  {expense.category}
</p>
    <p>Description: {expense.description}</p>
    <p>Date: {expense.date}</p>

    <button onClick={() => deleteExpense(expense.id)}>
      Delete
    </button>

    <button onClick={() => editExpense(expense)}>
      Edit
    </button>
  </div>
))}

</div>
);
}

export default App;
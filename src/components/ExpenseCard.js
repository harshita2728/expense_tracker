function ExpenseCard({ expense, index, deleteExpense }) {

  if (!expense) return null;

  return (
    <div className="card">
      <h3>{expense.name}</h3>
      <p>Category: {expense.category}</p>
      <p>Amount: ₹{expense.amount}</p>

      <button onClick={() => deleteExpense(index)}>
        Delete
      </button>
    </div>
    
  );
}

export default ExpenseCard;
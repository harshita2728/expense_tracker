import ExpenseCard from "./ExpenseCard";

function ExpenseList({ expenses, deleteExpense }) {

  if (!expenses || expenses.length === 0) {
    return <p>No expenses yet</p>;
  }

  return (
    <div>

      {expenses.map((expense, index) => (
        <ExpenseCard
          key={index}
          expense={expense}
          index={index}
          deleteExpense={deleteExpense}
        />
      ))}

    </div>
  );
}

export default ExpenseList;
function SummaryPanel({ expenses }) {

  const total = expenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  const categories = {};

  expenses.forEach(exp => {
    categories[exp.category] =
      (categories[exp.category] || 0) + exp.amount;
  });

  return (
    <div>

      <h2>Total: ₹{total}</h2>

      <h3>Category Breakdown</h3>

      {Object.keys(categories).map(cat => (
        <p key={cat}>
          {cat}: ₹{categories[cat]}
        </p>
      ))}

    </div>
  );
}

export default SummaryPanel;
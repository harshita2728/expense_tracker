import { useEffect, useState } from "react";

function CurrencyConverter({ expenses }) {

  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState(null);

  const total = expenses.reduce((sum, exp)=>sum+exp.amount,0);

  useEffect(()=>{

    fetch(`https://api.frankfurter.app/latest?from=INR&to=${currency}`)
      .then(res=>res.json())
      .then(data=>{
        setRate(data.rates[currency]);
      });

  },[currency]);

  return (
    <div>

      <h3>Currency Converter</h3>

      <select onChange={(e)=>setCurrency(e.target.value)}>
        <option>USD</option>
        <option>EUR</option>
        <option>GBP</option>
      </select>

      {rate && (
        <p>
          Converted Total: {(total * rate).toFixed(2)} {currency}
        </p>
      )}

    </div>
  );
}

export default CurrencyConverter;
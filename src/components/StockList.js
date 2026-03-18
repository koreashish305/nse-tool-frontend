import React, { useEffect, useState } from "react";

function StockList({ index }) {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    fetch(`https://nse-tool-backend.onrender.com/stocks?index=${index}`)
      .then((res) => res.json())
      .then((data) => setStocks(data));
  }, [index]);

  return (
    <div>
      <h2>Stocks in {index}</h2>
      <ul>
        {stocks.map((s) => (
          <li key={s.symbol}>
            {s.name} | Volume Ratio: {s.volume_ratio} | Momentum: {s.momentum}{" "}
            <a href={s.link} target="_blank" rel="noreferrer">View Chart</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StockList;

import React, { useEffect, useState } from "react";

function IndexList({ onSelectIndex }) {
  const [indices, setIndices] = useState([]);

  useEffect(() => {
    fetch("https://nse-tool-backend.onrender.com/indices")
      .then((res) => res.json())
      .then((data) => setIndices(data));
  }, []);

  return (
    <div>
      <h2>Sector Indices</h2>
      <ul>
        {indices.map((i, idx) => (
          <li key={idx}>
            <button onClick={() => onSelectIndex(i.name)}>
              {i.name} (Change: {i.change_pct})
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default IndexList;

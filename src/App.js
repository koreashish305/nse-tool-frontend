import React, { useState } from "react";
import IndexList from "./components/IndexList";
import StockList from "./components/StockList";

function App() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>NSE Momentum Screener</h1>
      <IndexList onSelectIndex={setSelectedIndex} />
      {selectedIndex && <StockList index={selectedIndex} />}
    </div>
  );
}

export default App;

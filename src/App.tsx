import React from 'react';
import './App.css';


import StockList from './components/StockList';
import StockChart from './components/StockChart';
import StockOrderMenu from './components/StockOrderMenu';
import StockOrderList from './components/StockOrderList';

function App() {
  return (
    <div className="App">
        <h1>Owl_Stocks | A stock order management app</h1>
        <StockList />
		<StockChart />
		<StockOrderMenu />
		<StockOrderList />
    </div>
  );
}

export default App;



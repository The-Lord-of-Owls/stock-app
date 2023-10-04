import React from 'react';
import logo from './logo.svg';
import './App.css';


import StockList from './components/StockList';
import StockChart from './components/StockChart';

function App() {
  return (
    <div className="App">
        <h1>Owl_Stocks | A stock order management app</h1>
        <StockList />
		<StockChart />
    </div>
  );
}

export default App;



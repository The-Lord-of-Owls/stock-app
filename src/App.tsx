import React from 'react';
import './App.css';

//Our components
import StockList from './components/StockList';
import StockChart from './components/StockChart';
import StockOrderMenu from './components/StockOrderMenu';
import StockOrderList from './components/StockOrderList';
import NavBar from './components/NavBar';

function App() {
  return (
    <div className="App">
        <NavBar />
        <StockList />
		<StockChart />
		<StockOrderMenu />
		<StockOrderList />
    </div>
  );
}

export default App;



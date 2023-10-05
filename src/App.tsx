import React, { useEffect } from 'react';
import './App.css';

//Our components
import StockList from './components/StockList';
import StockChart from './components/StockChart';
import StockOrderMenu from './components/StockOrderMenu';
import StockOrderList from './components/StockOrderList';
import NavBar from './components/NavBar';

import { useDispatch } from 'react-redux'
import { addStock } from './redux/StockListSlice'

function App() {
	const dispatch = useDispatch()

	useEffect( () => {
		for (let i=0; i < 5; i++ ) {
			dispatch( addStock( {
				name: `Test ${ i }`,
				symbol: `$tst${ i }`,
				price: 42069,
				marketCap: 999999999,
				priceHistory: []
			} ))
		}
	}, [dispatch])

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



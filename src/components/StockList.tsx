import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import type { StockListState } from '../redux/StockListSlice'
import { setSelectedStock } from '../redux/StockListSlice'

import { Box, Paper, Typography, Button } from '@mui/material';

//A drop down menu to select a stock to display
function StockList(): React.JSX.Element {
	const stockList = useSelector( ( state: { stockList: StockListState } ) => state.stockList )
	const stocks = useMemo( () =>	Object.entries( stockList.stocks ),	[stockList.stocks] )
	const dispatch = useDispatch()

	return <Box sx={{ maxHeight: '300px', maxWidth: '800px', overflowY: 'auto' }}>
		<Typography variant="h2" component="div" sx={{textAlign: 'center'}}>Available Stocks</Typography>

		<Paper elevation={3} style={{ padding: '10px' }}>
			{stocks.map( ( stock ) => {
				return stock[1].name !== 'none' ? <Button key={stock[0]} variant="contained" color="primary" sx={{width: '90%', margin: '10px'}} onClick={() => dispatch( setSelectedStock( stock[1].name ) )}>
					{stock[1].name} | {stock[1].symbol} | {stock[1].price} | {stock[1].marketCap}
				</Button> : null
			} )}
		</Paper>
	</Box>
}

export default StockList



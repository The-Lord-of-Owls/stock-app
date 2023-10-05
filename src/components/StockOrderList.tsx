import React from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'

//A table displaying current orders and details about them
function StockOrderList(): React.JSX.Element {
	const rows: Array<any> = []	//This needs to be stored using context api, read up on this

	return <TableContainer component={Paper}>
		<Table sx={{ minWidth: 650 }} aria-label="simple table">
			<TableHead>
				<TableRow>
					<TableCell align="left">
						<Typography variant="h5" component="div">Stock Name</Typography>
					</TableCell>
					<TableCell align="left">
						<Typography variant="h5" component="div">Stock Symbol</Typography>
					</TableCell>
					<TableCell align="left">
						<Typography variant="h5" component="div">Start Price</Typography>
					</TableCell>
					<TableCell align="left">
						<Typography variant="h5" component="div">Target Price</Typography>
					</TableCell>
					<TableCell align="left">
						<Typography variant="h5" component="div">Order Type</Typography>
					</TableCell>
				</TableRow>
			</TableHead>
			<TableBody>
				{rows.map((row) => (
					<TableRow key={row.orderID} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
						<TableCell component="th" scope="row" align="left">{row.stockName}</TableCell>
						<TableCell align="left">{row.stockSymbol}</TableCell>
						<TableCell align="left">{row.startPrice}</TableCell>
						<TableCell align="left">{row.targetPrice}</TableCell>
						<TableCell align="left">{row.orderType}</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	</TableContainer>
}

export default StockOrderList



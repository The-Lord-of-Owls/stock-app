import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import type { StockListState } from '../redux/StockListSlice'
import { clearSelectedStock } from '../redux/StockListSlice'

import { useFormik } from 'formik'
import * as Yup from 'yup'

import { Box, Button, Typography, TextField } from '@mui/material'

//A menu built using formik to manage creation of orders
function StockOrderMenu(): React.JSX.Element {
	const stockList = useSelector( ( state: { stockList: StockListState } ) => state.stockList )

	const selectedStock = useMemo( (): string =>		stockList.selected || "none", 						[stockList.selected] )
	const selectedStockSymbol = useMemo( (): string =>	stockList.stocks[selectedStock].symbol || "none",	[selectedStock, stockList.stocks] )
	const selectedStockPrice = useMemo( (): number =>	stockList.stocks[selectedStock].price || 0,			[selectedStock, stockList.stocks] )

	const dispatch = useDispatch()

	function addStockOrder( values: { orderType: string, targetPrice: string} ) {
		//Add the order into state management for orders
	}

	//Creating our form validation
	const formik = useFormik({
		initialValues: {
			orderType: '',		//order type: long/short
			targetPrice: ''	//price when the order should be executed
		},
		validationSchema: Yup.object( {
			orderType: Yup.string().required( "You must select an order type" ),
			targetPrice: Yup.string().required( "You must select a target price" ),
		} ),
		onSubmit: (values): void => addStockOrder( values )
	})

	return <Box sx={{maxWidth: '800px'}}>
		<Typography variant="h2" component="div" sx={{textAlign: 'center'}}>Create Order</Typography>

		<Typography variant="h6" component="div">Selected Stock: {selectedStock}</Typography>
		{selectedStock !== "none" ? <>
			<Typography variant="h6" component="div">Selected Stock: {selectedStock}</Typography>
			<Typography variant="h6" component="div">Current Symbol: {selectedStockSymbol}</Typography>
			<Typography variant="h6" component="div">Current Value: {selectedStockPrice}</Typography>
		</> : null}

		<form onSubmit={formik.handleSubmit}>
			<TextField fullWidth id="orderType" name="orderType" label="Order Type" variant="outlined"
				onChange={formik.handleChange}
				onBlur={formik.handleBlur}
				value={formik.values.orderType}
				error={formik.touched.orderType && Boolean(formik.errors.orderType)}
				helperText={formik.touched.orderType && formik.errors.orderType} />

			<TextField fullWidth id="targetPrice" name="targetPrice" label="Target Price" variant="outlined"
				onChange={formik.handleChange}
				onBlur={formik.handleBlur}
				value={formik.values.targetPrice}
				error={formik.touched.targetPrice && Boolean(formik.errors.targetPrice)}
				helperText={formik.touched.targetPrice && formik.errors.targetPrice} />

			<Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: '1rem' }}>
				<Typography variant="h4" component="div" sx={{textAlign: 'center'}}>Add Order</Typography>
			</Button>
		</form>

		<Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: '1rem' }}>
			<Typography variant="h4" component="div" sx={{textAlign: 'center'}} onClick={() => dispatch( clearSelectedStock('')) }>Clear Selected Stock</Typography>
		</Button>
	</Box>
}

export default StockOrderMenu



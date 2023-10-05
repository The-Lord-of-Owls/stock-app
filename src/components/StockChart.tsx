import React, { useMemo } from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

import { useSelector } from 'react-redux'
import type { StockListState } from '../redux/StockListSlice'

import { Typography, Box } from '@mui/material'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

//A chart that displays stock price history
function StockChart(): React.JSX.Element {
	const stockList = useSelector( ( state: { stockList: StockListState } ) => state.stockList )

	const selectedStock = useMemo( (): string => stockList.selected || "none",	[stockList.selected] )


	const options = {
		responsive: true,
		plugins: {
			legend: {
				position: 'top' as const
			},
			title: {
				display: false,
				text: ''
			}
		}
	}

	const data = {
		labels: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		],
		datasets: [
			{
				label: "Market Cap",
				data: {},
				borderColor: 'rgba(0, 0, 100, 0.5)',
				backgroundColor: 'rgba(0, 0, 200, 0.5)'
			},
			{
				label: "Price",
				data: {},
				borderColor: 'rgba(0, 100, 0, 0.5)',
				backgroundColor: 'rgba(0, 200, 0, 0.5)'
			}
		]
	}

	return <Box sx={{maxWidth: '800px'}}>
		{ selectedStock !== "none" ?
			<Typography variant="h2" component="div" sx={{textAlign: 'center'}}>{selectedStock} Price History</Typography> :
		<Typography variant="h2" component="div" sx={{textAlign: 'center'}}>No Stock Selected</Typography>}

		<Line options={options} data={data} />
	</Box>
}

export default StockChart



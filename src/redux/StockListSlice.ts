import { Slice, createSlice } from '@reduxjs/toolkit'

export interface StockHistory {
	date: number
	price: number
}

export interface Stock {
	name: string
	symbol: string
	price: number
	marketCap: number
	priceHistory: Array<StockHistory>
}

export interface StockListState {
	stocks: Array<Stock>
}

const initialState: StockListState = {
	stocks: []
}

export const StockListSlice: Slice = createSlice({
	name: 'stockList',
	initialState,
	reducers: {
		addStock: (): void => {
			//For adding a stored stock
		},
		removeStock: (): void => {
			//For removing a stored stock
		},
		updateStock: (): void => {
			//For updating a stored stock
		}
	}
})

export const { addStock, removeStock, updateStock } = StockListSlice.actions
export default StockListSlice.reducer



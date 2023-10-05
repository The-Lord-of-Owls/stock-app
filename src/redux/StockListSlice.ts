import { Slice, createSlice } from '@reduxjs/toolkit'

export interface StockHistory {
	readonly date: number
	readonly price: number
}

export interface Stock {
	readonly name: string
	readonly symbol: string
	price: number
	marketCap: number
	priceHistory: Array<StockHistory>
}

export interface StockListState {
	selected: string
	stocks: {
		[propName: string]: Stock
	}
}

const initialState: StockListState = {
	selected: 'none',
	stocks: {
		none: {
			name: 'none',
			symbol: 'none',
			price: 0,
			marketCap: 0,
			priceHistory: []
		}
	}
}

//Creating our slice
export const StockListSlice: Slice = createSlice({
	name: 'stockList',
	initialState,										//initial state values set here
	reducers: {
		setSelectedStock: (state, action) => {			//payload is a string
			if ( state.stocks[ action.payload ] !== undefined )		//We only set the selected stock if the selection is actually in the stocks object
				state.selected = action.payload
		},
		clearSelectedStock: (state, action) => {				//no payload
			state.selected = 'none'
		},
		addStock: (state, action): void => {			//payload is a stock
			//For adding a stored stock
			state.stocks[ action.payload.name ] = action.payload
		},
		removeStock: (state, action): void => {			//payload is a string
			//For removing a stored stock
			state.stocks[ action.payload ] = null
		},
		updateStock: (state, action): void => {			//payload is a Stock
			//For updating a stored stock
			if ( state.stocks[ action.payload.name ] !== undefined )	//We only update stocks that are in the table
				state.stocks[ action.payload.name ] = action.payload
		}
	}
})

export const { setSelectedStock, clearSelectedStock, addStock, removeStock, updateStock } = StockListSlice.actions
export default StockListSlice.reducer



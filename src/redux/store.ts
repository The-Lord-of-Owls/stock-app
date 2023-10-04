import { configureStore } from '@reduxjs/toolkit'
import { ToolkitStore } from '@reduxjs/toolkit/dist/configureStore'

//Import slices here


const store: ToolkitStore = configureStore({
	reducer: {
		//Add our slices here
	}
})

//Export our store
export default store

//Export our types
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch



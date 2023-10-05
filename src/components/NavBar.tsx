import React from 'react';
import { AppBar, Box, Toolbar, Typography } from '@mui/material'

//Our navbar
function NavBar(): React.JSX.Element {
	return <Box sx={{ flexGrow: 1 }}>
		<AppBar position="static">
			<Toolbar>
				<Typography variant="h1" component="div" sx={{ flexGrow: 1 }}>Owl_Stocks | A stock order management app</Typography>
			</Toolbar>
		</AppBar>
	</Box>
}

export default NavBar



import { createTheme } from '@mui/material';

const theme = createTheme({
components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
        
        },
      },
    },
  },
  palette: {
    primary: {
      main: '#13161D', 
    },
    secondary: {
      main: '#FFFFFF',
    },
    info:{
      main: '#0062FF'
    }
  },
   typography: {
        fontFamily: 'Poppins, sans-serif',
      
},
 
});

export default theme;
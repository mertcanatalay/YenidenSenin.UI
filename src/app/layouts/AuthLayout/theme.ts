// src/theme/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1E293B', // Güven veren koyu lacivert-antrasit
      light: '#334155',
      dark: '#0F172A',
    },
    secondary: {
      main: '#FF5722', // E-ticaret aksiyon rengi (Sepet/Alışveriş turuncusu)
      light: '#FF8A65',
      dark: '#E64A19',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none', // Butonlarda tüm harflerin büyük olmasını engeller
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: '10px 20px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
  },
});

export default theme;
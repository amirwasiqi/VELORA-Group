import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2d374d',
      light: '#475b82',
      dark: '#1e2535',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#c9a227',
      light: '#e0bc4a',
      dark: '#a8841f',
      contrastText: '#1e2535',
    },
    background: {
      default: '#f8f9fb',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e2535',
      secondary: '#5a6a85',
    },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontWeight: 600, letterSpacing: '-0.01em' },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 22px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        containedSecondary: {
          color: '#1e2535',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px rgba(30,37,53,0.08), 0 4px 12px rgba(30,37,53,0.04)',
        },
      },
    },
  },
});

export default theme;

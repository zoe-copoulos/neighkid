import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark', // Enables dark mode
    primary: {
      main: '#20c997', // Teal (you can change this)
    },
    secondary: {
      main: '#ff4081', // Pink accent (or pick your own)
    },
    background: {
      default: '#121212', // Dark background
      paper: '#1e1e1e', // Slightly lighter for contrast
    },
    text: {
      primary: '#ffffff', // White text for readability
      secondary: '#b0b0b0', // Softer grey for less emphasis
    },
  },
  typography: {
    fontFamily: '"Inter", "Arial", sans-serif', // Change font if desired
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    button: { textTransform: 'none' }, // Removes all-caps default on buttons
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px', // Smooth button corners
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e', // Dark background for cards
          color: '#ffffff',
          padding: '16px',
          borderRadius: '12px',
        },
      },
    },
  },
});

export default darkTheme;

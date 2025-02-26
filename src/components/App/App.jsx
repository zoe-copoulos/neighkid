import { useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import useStore from '../../zustand/store';
import Nav from '../Nav/Nav';
import Header from '../Header/Header';
import LoginPage from '../LoginPage/LoginPage';
import RegisterPage from '../RegisterPage/RegisterPage';
import AdminDashboard from '../AdminDashboard/AdminDashboard';
import BlanketRecommendation from '../BlanketRecommendation/BlanketRecommendation';
import Dashboard from '../Dashboard/Dashboard';
import AddHorse from '../AddHorse/AddHorse';
import UpdateHorse from '../UpdateHorse/UpdateHorse';

// perhaps I ended up putting styling in every element because I could not figure it out 🤷‍♀️
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#737AFF', // Purple (matching logo)
    },
    secondary: {
      main: '#FB52FF', // Pink accent (matching logo)
    },
    background: {
      default: '#121212', // Dark background
      paper: '#1e1e1e', // Slightly lighter for cards
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: 'Merriweather, sans-serif', 
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 'bold',
        },
      },
    },
  },
});


function App() {
  const user = useStore((state) => state.user);
  const fetchUser = useStore((state) => state.fetchUser);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline /> {/* Ensures global dark styles are applied */}
      
      <Header />
      
      <main>
        <Routes>
          {/* homepage or login depending on auth */}
          <Route 
            exact path="/"
            element={user.id ? <Dashboard /> : <Navigate to="/login" replace />}
          />

          {/* login page */}
          <Route 
            exact path="/login"
            element={user.id ? <Navigate to="/" replace /> : <LoginPage />}
          />

          {/* registration page */}
          <Route 
            exact path="/registration"
            element={user.id ? <Navigate to="/" replace /> : <RegisterPage />}
          />

          {/* admin dashboard */}
          <Route exact path="/admin" element={<AdminDashboard />} />

          {/* add horse page */}
          <Route exact path="/admin/add-horse" element={<AddHorse />} />

          {/* update horse page */}
          <Route exact path="/admin/update-horse/:horseId" element={<UpdateHorse />} />

          {/* user dashboard */}
          <Route exact path="/dashboard" element={<Dashboard />} />

          {/* blanket recommendation*/}
          <Route exact path="/recommendation" element={<BlanketRecommendation />} />

          {/* about */}
          <Route 
            exact path="/about"
            element={
              <>
                <h2>About Neighkid</h2>
                <p>
                  Neighkid was conceived with the goal of helping horse owners and barn staff blanket smarter, 
                  not harder.
                </p>
                <p>
                  Created by Zoe Copoulos, Neighkid's simple blanket recommendation logic uses real-time weather information
                  to make blanketing choices stress-free and give you more time to enjoy your horse1
                  <span className="squiggle"> </span>
                </p>
                {/* <p>
                  --From Steve McConnell's <em>Code Complete</em>.
                </p> */}
              </>
            }
          />

          {/* catch all error */}
          <Route path="*" element={<h2>404 Page Not Found</h2>} />
        </Routes>
      </main>
      
      <footer>
        <p>Copyright © {new Date().getFullYear()}</p>
      </footer>
    </ThemeProvider>
  );
}

export default App;

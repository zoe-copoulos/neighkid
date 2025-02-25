import { NavLink, useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import { Box, Button } from '@mui/material';

function Nav() {
  const user = useStore((store) => store.user);
  const logOut = useStore((store) => store.logOut);
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      {/* About Link */}
      <Button
        component={NavLink}
        to="/about"
        sx={{ color: "white" }}
      >
        About
      </Button>

      {!user.id ? (
        <>
          <Button
            component={NavLink}
            to="/login"
            sx={{ color: "white" }}
          >
            Login
          </Button>
          <Button
            component={NavLink}
            to="/registration"
            sx={{ color: "white" }}
          >
            Register
          </Button>
        </>
      ) : (
        <>
          <Button
            component={NavLink}
            to="/"
            sx={{ color: "white" }}
          >
            Home
          </Button>
          <Button
            sx={{ color: "white" }}
            onClick={() => {
              logOut();
              navigate('/login'); // Redirect to login after logout
            }}
          >
            Log Out
          </Button>
        </>
      )}
    </Box>
  );
}

export default Nav;

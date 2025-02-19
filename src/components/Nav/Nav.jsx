import { NavLink } from 'react-router-dom';
import useStore from '../../zustand/store';

function Nav() {
  const user = useStore((store) => store.user);
  const logOut = useStore((store) => store.logOut); //logOut function from Zustand

  return (
    <nav>
      <ul>
        {
          // User is not logged in, render these links:
          !user.id && (
            <>
              <li>
                <NavLink to="/login">Login</NavLink>
              </li>
              <li>
                <NavLink to="/registration">Register</NavLink>
              </li>
            </>
          )
        }
        {
          // User is logged in, render these links:
          user.id && (
            <>
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink
                  to="/"
                  onClick={(e) => {
                    e.preventDefault();
                    logOut(); // calls logOut in Zustand
                  }}
                >
                  Log Out
                </NavLink>
              </li>
            </>
          )
        }
        {/* Show these links regardless of auth status: */}
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;

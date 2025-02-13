import useStore from '../../zustand/store'
import react from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';

function HomePage() {
  const user = useStore((state) => state.user);
  const logOut = useStore((state) => state.logOut);

  return (
    <>
      <h2>Neighkid</h2>
      <h3>Logged in Users can see this page</h3>
      <p>Your username is: {user.username}</p>
      <p>Your ID is: {user.id}</p>
      <p>{ JSON.stringify( user ) }</p>
      <button onClick={logOut}>
        Log Out
      </button>
    </>
  );
}


export default HomePage;

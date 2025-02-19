import { useState, useEffect } from 'react';
import axios from 'axios';

const HorseDropdown = ({ selectedHorse, setSelectedHorse }) => {
  // state to store the list of horses
  const [horses, setHorses] = useState([]);

  //  Fetch the list of horses
  useEffect(() => {
    axios
      .get('/api/horse.router')
      .then((response) => {
        setHorses(response.data); // Store horses in state
      })
      .catch((error) => {
        console.error('Error fetching horses:', error);
      });
  }, []);

  return (
    <select
      value={selectedHorse}
      onChange={(e) => setSelectedHorse(e.target.value)}
    >
      <option value="">Select a horse</option>
      {horses.map((horse) => (
        <option key={horse.id} value={horse.id}>
          {horse.horse_name}
        </option>
      ))}
    </select>
  );
};

export default HorseDropdown;

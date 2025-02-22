import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';

const Dashboard = () => {
  const navigate = useNavigate();

  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const temperature = useStore((store) => store.temperature);
  const selectedHorseId = useStore((store) => store.selectedHorseId);
  const setTemperature = useStore((store) => store.setTemperature);
  const setSelectedHorseId = useStore((store) => store.setSelectedHorseId);

  useEffect(() => {
    fetchHorses();
  }, []);

  const handleSubmit = () => {
    navigate('/recommendation');
  };

  return (
    <div className="p-6">
      <h1>Dashboard</h1>
      <select
        onChange={(e) => setSelectedHorseId(e.target.value)}
        value={selectedHorseId}
      >
        <option value="">Select a horse</option>
        {horses.map((horse) => (
          <option key={horse.id} value={horse.id}>
            {horse.horse_name}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={temperature}
        onChange={(e) => setTemperature(e.target.value)}
        placeholder="Enter Temperature"
      />
      <button onClick={handleSubmit}>Get Recommendation</button>
    </div>
  );
};

export default Dashboard;

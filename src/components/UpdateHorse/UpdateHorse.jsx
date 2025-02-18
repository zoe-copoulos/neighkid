import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const UpdateHorse = () => {
  const { horseId } = useParams(); // get horse by ID - Returns an object of key/value pairs of the dynamic params from the current URL that were matched by the routes. Child routes inherit all params from their parent routes.
  const navigate = useNavigate();

  // state for horse info
  const [horse_name, setHorseName] = useState('');
  const [owner, setOwner] = useState('');
  const [clipped_status, setClippedStatus] = useState(false);

  // fetch horse info
  useEffect(() => {
    axios.get(`/api/horse.router/${horseId}`)
      .then((response) => {
        const horse = response.data;
        setHorseName(horse.horse_name);
        setOwner(horse.owner);
        setClippedStatus(horse.clipped_status);
      })
      .catch((error) => {
        console.error('Error fetching horse details:', error);
      });
  }, [horseId]);

  // handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`/api/horse.router/${horseId}`, { horse_name, owner, clipped_status });
      navigate('/admin'); // redirect to admin dashboard
    } catch (error) {
      console.error('Error updating horse:', error);
    }
  };

  return (
    <div className="p-6">
      <h1>Update Horse</h1>
      <form onSubmit={handleSubmit}>
        {/* update horse name */}
        <input
          type="text"
          value={horse_name}
          onChange={(e) => setHorseName(e.target.value)}
          placeholder="Horse Name"
          required
        />

        {/* update owner */}
        <input
          type="text"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Owner Name"
          required
        />

        {/* update clipped status */}
        <label>
          Clipped:
          <input
            type="checkbox"
            checked={clipped_status}
            onChange={() => setClippedStatus(!clipped_status)}
          />
        </label>

        {/* update or cancel buttons */}
        <button type="submit">Update Horse</button>
        <button type="button" onClick={() => navigate('/admin')}>Cancel</button>
      </form>
    </div>
  );
};

export default UpdateHorse;

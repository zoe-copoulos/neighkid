import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import useStore from '../../zustand/store';

const UpdateHorse = () => {
  const { horseId } = useParams(); // get horse by ID - Returns an object of key/value pairs of the dynamic params from the current URL that were matched by the routes. Child routes inherit all params from their parent routes.
  const navigate = useNavigate();
  const fetchHorseDetails = useStore((store) => store.fetchHorseDetails);
  const horseDetails = useStore((store) => store.horseDetails);
  const setOwner = useStore((store) => store.setOwner);
  const setHorseName = useStore((store) => store.setHorseName);
  const setClippedStatus = useStore((store) => store.setClippedStatus);
  const deleteHorse = useStore((store) => store.deleteHorse);

  const { owner, horse_name, clipped_status } = horseDetails;

  const clippedStatusAsBoolean = clipped_status === 1;

  // fetch horse info
  useEffect(() => {
    fetchHorseDetails(horseId);
  }, [horseId]);

  // handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`/api/horse/${horseId}`, {
        horse_name,
        owner,
        clipped_status,
      });
      navigate('/admin'); // redirect to admin dashboard
    } catch (error) {
      console.error('Error updating horse:', error);
    }
  };

  // handle delete horse
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${horse_name}?`)) {
      try {
        await deleteHorse(horseId);
        navigate('/admin'); // Redirect to admin dashboard after deletion
      } catch (error) {
        console.error('Error deleting horse:', error);
      }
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
            checked={clippedStatusAsBoolean}
            onChange={() => setClippedStatus(!clippedStatusAsBoolean)}
          />
        </label>

        {/* update, cancel, delete buttons */}
        <button type="submit">Update Horse</button>
        <button type="button" onClick={() => navigate('/admin')}>
          Cancel
        </button>
        <button type="button" onClick={handleDelete} style={{ background: 'red', color: 'white' }}>
          Delete Horse
        </button>
      </form>
    </div>
  );
};

export default UpdateHorse;

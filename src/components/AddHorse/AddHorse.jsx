// import { useState } from 'react';
// import axios from 'axios';


// const AddHorse = () => {
//    const [horse_name, setHorseName] = useState('');
//    const [owner, setOwner] = useState('');
//    const [clipped_status, setClippedStatus] = useState(false);
//    const navigate = useNavigate();
//     const handleSubmit = async () => {
//      try {
//        await axios.post('/api/horse', { horse_name, owner, clipped_status });
//        navigate('/admin'); // Redirect after adding horse
//      } catch (error) {
//        console.error('Error adding horse:', error);
//      }
//    };
//     return (
//      <div className="p-6">
//        <h1>Add Horse</h1>
//        <input
//          type="text"
//          value={horse_name}
//          onChange={(e) => setHorseName(e.target.value)}
//          placeholder="Horse Name"
//          required
//        />
//        <input
//          type="text"
//          value={owner}
//          onChange={(e) => setOwner(e.target.value)}
//          placeholder="Owner Name"
//          required
//        />
//        <label>
//          Clipped:
//          <input
//            type="checkbox"
//            checked={clipped_status}
//            onChange={() => setClippedStatus(!clipped_status)}
//          />
//        </label>
//        <button onClick={handleSubmit}>Save</button>
//      </div>
//    );
//  };
 
//   export default AddHorse;

import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';

const AddHorse = () => {
  const navigate = useNavigate();
  
  // Zustand state and actions
  const addHorse = useStore((store) => store.addHorse);
  const horseDetails = useStore((store) => store.horseDetails);
  const setOwner = useStore((store) => store.setOwner);
  const setHorseName = useStore((store) => store.setHorseName);
  const setClippedStatus = useStore((store) => store.setClippedStatus);

  const { owner, horse_name, clipped_status } = horseDetails;

  // handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addHorse({ horse_name, owner, clipped_status });
      navigate('/admin'); // Redirect after adding horse
    } catch (error) {
      console.error('Error adding horse:', error);
    }
  };

  return (
    <div className="p-6">
      <h1>Add Horse</h1>
      <form onSubmit={handleSubmit}>
        {/* Horse Name */}
        <input
          type="text"
          value={horse_name}
          onChange={(e) => setHorseName(e.target.value)}
          placeholder="Horse Name"
          required
        />

        {/* Owner Name */}
        <input
          type="text"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Owner Name"
          required
        />

        {/* Clipped Status */}
        <label>
          Clipped:
          <input
            type="checkbox"
            checked={clipped_status === 1} // Ensure boolean value
            onChange={() => setClippedStatus(clipped_status === 0 ? 1 : 0)}
          />
        </label>

        {/* Submit & Cancel Buttons */}
        <button type="submit">Save</button>
        <button type="button" onClick={() => navigate('/admin')}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default AddHorse;

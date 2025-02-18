import { useState } from 'react';
import axios from 'axios';


const AddHorse = () => {
   const [horse_name, setHorseName] = useState('');
   const [owner, setOwner] = useState('');
   const [clipped_status, setClippedStatus] = useState(false);
   const navigate = useNavigate();
    const handleSubmit = async () => {
     try {
       await axios.post('/api/horse.router', { horse_name, owner, clipped_status });
       navigate('/admin'); // Redirect after adding horse
     } catch (error) {
       console.error('Error adding horse:', error);
     }
   };
    return (
     <div className="p-6">
       <h1>Add Horse</h1>
       <input
         type="text"
         value={horse_name}
         onChange={(e) => setHorseName(e.target.value)}
         placeholder="Horse Name"
         required
       />
       <input
         type="text"
         value={owner}
         onChange={(e) => setOwner(e.target.value)}
         placeholder="Owner Name"
         required
       />
       <label>
         Clipped:
         <input
           type="checkbox"
           checked={clipped_status}
           onChange={() => setClippedStatus(!clipped_status)}
         />
       </label>
       <button onClick={handleSubmit}>Save</button>
     </div>
   );
 };
 
  export default AddHorse;


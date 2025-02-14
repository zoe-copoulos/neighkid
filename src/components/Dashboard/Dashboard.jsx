import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const Dashboard = () => {
 const [temperature, setTemperature] = useState('');
 const [horse, setHorse] = useState([]);
 const [selectedHorse, setSelectedHorse] = useState('');
 const navigate = useNavigate();


 useEffect(() => {
   axios.get('/api/horse.router').then((response) => {
     setHorses(response.data);
   });
 }, []);


 const handleSubmit = () => {
   navigate('/recommendation', { state: { temperature, selectedHorse } });
 };


 return (
   <div className="p-6">
     <h1>Dashboard</h1>
     <select onChange={(e) => setSelectedHorse(e.target.value)}>
       <option value="">Select a horse</option>
       {horses.map((horse) => (
         <option key={horse.id} value={horse.id}>{horse.horse_name}</option>
       ))}
     </select>
     <input type="number" value={temperature} onChange={(e) => setTemperature(e.target.value)} placeholder="Enter Temperature" />
     <button onClick={handleSubmit}>Get Recommendation</button>
   </div>
 );
};


export default Dashboard;




import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const AdminDashboard = () => {
 const [horses, setHorses] = useState([]);
 const navigate = useNavigate();


 useEffect(() => {
   axios.get('/api/horses').then((response) => {
     setHorses(response.data);
   });
 }, []);


 return (
   <div className="p-6">
     <h1>Admin Dashboard</h1>
     <button onClick={() => navigate('/admin/add-horse')}>Add Horse</button>
     <ul>
       {horses.map((horse) => (
         <li key={horse.id}>
           {horse.horsename} <button onClick={() => navigate(`/admin/update-horse/${horse.id}`)}>Edit</button>
         </li>
       ))}
     </ul>
   </div>
 );
};


export default AdminDashboard;




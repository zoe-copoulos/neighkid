import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';

const AdminDashboard = () => {
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const navigate = useNavigate();
  const user = useStore((store) => store.user);

  console.log (horses)

  useEffect(() => {
    fetchHorses();
  }, []);

  // useEffect(() => {
  //   if (!user.id) {
  //     navigate('/login');
  //   }
  // }, [user, navigate]);

  // // ✅ Redirect to login if user is NOT an admin
  // useEffect(() => {
  //   if (!user.id || user.clearance_level !== 1) {
  //     navigate('/login');
  //   }
  // }, [user, navigate]); // Watches `user` state

  return (
    <div className="p-6">
      <h1>Admin Dashboard</h1>
      <button onClick={() => navigate('/admin/add-horse')}>Add Horse</button>
      <ul>
        {horses.map((horse) => (
          <li key={horse.id}>
            {horse.horse_name}{' '}
            <button onClick={() => navigate(`/admin/update-horse/${horse.id}`)}>
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;

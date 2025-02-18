import { useNavigate } from 'react-router-dom';

const AddHorseButton = () => {
  const navigate = useNavigate(); // navigation hook

  return (
    <button onClick={() => navigate('/admin/add-horse')}>
      Add Horse
    </button>
  );
};

export default AddHorseButton;

// currently unsure I even need this since I wrote the same thing in the admin dashboard but here it is anyway
// I could replace that in admin dashboard with this reusable button in theory?
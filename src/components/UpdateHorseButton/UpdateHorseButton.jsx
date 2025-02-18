import { useNavigate } from 'react-router-dom';

const UpdateHorseButton = ({ horseId }) => {
  const navigate = useNavigate(); // navigation hook

  return (
    <button onClick={() => navigate(`/admin/update-horse/${horseId}`)}>
      Update Horse
    </button>
  );
};

export default UpdateHorseButton;

// much like AddHorseButton I...
// currently unsure I even need this since I wrote the same thing in the admin dashboard but here it is anyway
// I could replace that in admin dashboard with this reusable button in theory?
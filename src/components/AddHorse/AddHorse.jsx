import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import {
  TextField,
  Button,
  Typography,
  Box,
  Checkbox,
  FormControlLabel,
  Paper,
} from '@mui/material';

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
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
      <Paper
        sx={{
          p: 4,
          width: 400,
          backgroundColor: '#1e1e1e',
          color: 'white',
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" gutterBottom>
          Add Horse
        </Typography>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          {/* Horse Name */}
          <TextField
            label="Horse Name"
            value={horse_name}
            onChange={(e) => setHorseName(e.target.value)}
            fullWidth
            required
            InputLabelProps={{ style: { color: '#b0b0b0' } }}
            sx={{ input: { color: 'white' } }}
          />

          {/* Owner Name */}
          <TextField
            label="Owner Name"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            fullWidth
            required
            InputLabelProps={{ style: { color: '#b0b0b0' } }}
            sx={{ input: { color: 'white' } }}
          />

          {/* Clipped Status */}
          <FormControlLabel
            control={
              <Checkbox
                checked={clipped_status === 1}
                onChange={() => setClippedStatus(clipped_status === 0 ? 1 : 0)}
                sx={{ color: '#20c997' }}
              />
            }
            label="Clipped"
            sx={{ color: 'white' }}
          />

          {/* Submit & Cancel Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/admin')}
              sx={{ color: 'secondary', borderColor: 'secondary' }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
export default AddHorse;

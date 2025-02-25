import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import { Container, TextField, Button, Typography, Box, Paper, Switch, FormControlLabel } from '@mui/material';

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
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom textAlign="center">
          Add a New Horse
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* Horse Name */}
          <TextField
            label="Horse Name"
            variant="outlined"
            fullWidth
            value={horse_name}
            onChange={(e) => setHorseName(e.target.value)}
            required
            sx={{ mb: 2 }}
          />

          {/* Owner Name */}
          <TextField
            label="Owner Name"
            variant="outlined"
            fullWidth
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            required
            sx={{ mb: 2 }}
          />

          {/* Clipped Status (MUI Switch) */}
          <FormControlLabel
            control={
              <Switch
                checked={clipped_status === 1} // Ensures boolean value
                onChange={() => setClippedStatus(clipped_status === 0 ? 1 : 0)}
              />
            }
            label="Clipped"
            sx={{ mb: 2 }}
          />

          {/* Buttons */}
          <Box display="flex" justifyContent="space-between" mt={2}>
            <Button variant="contained" color="primary" type="submit">
              Save
            </Button>
            <Button variant="outlined" color="secondary" onClick={() => navigate('/admin')}>
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default AddHorse;

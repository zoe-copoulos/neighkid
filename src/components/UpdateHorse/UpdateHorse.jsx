import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import useStore from '../../zustand/store';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Switch,
  FormControlLabel,
} from '@mui/material';

const UpdateHorse = () => {
  const { horseId } = useParams();
  const navigate = useNavigate();
  const fetchHorseDetails = useStore((store) => store.fetchHorseDetails);
  const horseDetails = useStore((store) => store.horseDetails);
  const setOwner = useStore((store) => store.setOwner);
  const setHorseName = useStore((store) => store.setHorseName);
  const setClippedStatus = useStore((store) => store.setClippedStatus);
  const deleteHorse = useStore((store) => store.deleteHorse);

  const { owner, horse_name, clipped_status } = horseDetails;
  const clippedStatusAsBoolean = clipped_status === 1;

  useEffect(() => {
    fetchHorseDetails(horseId);
  }, [horseId]);

  console.log('Updating horse with details:', {
    horse_name,
    owner,
    clipped_status,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`/api/horse/${horseId}`, {
        horse_name,
        owner,
        clipped_status,
        pic: horseDetails.pic || null,
      });
      navigate('/admin');
    } catch (error) {
      console.error('Error updating horse:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${horse_name}?`)) {
      try {
        await deleteHorse(horseId);
        navigate('/admin');
      } catch (error) {
        console.error('Error deleting horse:', error);
      }
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={6}
        sx={{
          padding: 4,
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 3,
          backgroundColor: '#1e1e1e',
          color: 'white',
        }}
      >
        <Typography variant="h4" gutterBottom>
          Update Horse
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
          <TextField
            fullWidth
            label="Horse Name"
            variant="outlined"
            margin="normal"
            required
            value={horse_name}
            onChange={(e) => setHorseName(e.target.value)}
            InputProps={{ sx: { color: 'white' } }}
            InputLabelProps={{ sx: { color: 'white' } }}
            sx={{ backgroundColor: '#2c2c2c', borderRadius: 1 }}
          />

          <TextField
            fullWidth
            label="Owner Name"
            variant="outlined"
            margin="normal"
            required
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            InputProps={{ sx: { color: 'white' } }}
            InputLabelProps={{ sx: { color: 'white' } }}
            sx={{ backgroundColor: '#2c2c2c', borderRadius: 1 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={clippedStatusAsBoolean}
                onChange={() => setClippedStatus(!clippedStatusAsBoolean)}
                color="primary"
              />
            }
            label="Clipped"
            sx={{ mt: 2 }}
          />

          {/* <label>
         Clipped:
         <input
           type="checkbox"
           checked={clippedStatusAsBoolean}
           onChange={() => setClippedStatus(!clippedStatusAsBoolean)}
         />
       </label> */}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button type="submit" variant="contained" color="primary">
              Update Horse
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate('/admin')}
            >
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={handleDelete}>
              Delete Horse
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default UpdateHorse;

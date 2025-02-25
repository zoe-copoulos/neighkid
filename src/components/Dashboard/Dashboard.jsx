import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import { Button, TextField, FormControl, InputLabel, Select, MenuItem, Card, CardContent, Typography, Container } from '@mui/material';

const Dashboard = () => {
  const navigate = useNavigate();

  // Zustand store functions and state
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const selectedHorseId = useStore((store) => store.selectedHorseId);
  const setZip = useStore((store) => store.setZip);
  const zip = useStore((store) => store.zip);
  const setSelectedHorseId = useStore((store) => store.setSelectedHorseId);
  const fetchWeather = useStore((store) => store.fetchWeather);
  const weatherData = useStore((store) => store.weatherData);
  const loading = useStore((store) => store.loading);
  const error = useStore((store) => store.error);

  // Fetch horses on component mount
  useEffect(() => {
    fetchHorses();
    setSelectedHorseId('');
    setZip('');
  }, [fetchHorses, setSelectedHorseId, setZip]);

  // Handle fetching weather data
  const handleFetchWeather = () => {
    if (zip) {
      fetchWeather(zip);
    } else {
      alert('Please enter a zip code');
    }
  };

  // Handle form submission
  const handleSubmit = () => {
    if (!selectedHorseId) {
      alert('Please select a horse');
      return;
    }

    if (!zip) {
      alert('Please enter a valid zip code');
      return;
    }

    navigate('/recommendation');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 3, boxShadow: 3, borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Dashboard
          </Typography>

          {/* Select Horse */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Select a Horse</InputLabel>
            <Select
              value={selectedHorseId}
              onChange={(e) => setSelectedHorseId(e.target.value)}
            >
              <MenuItem value="">Select a horse</MenuItem>
              {horses.map((horse) => (
                <MenuItem key={horse.id} value={horse.id}>
                  {horse.horse_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Enter Zip Code */}
          <TextField
            fullWidth
            label="Enter Zip Code"
            variant="outlined"
            type="text"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            placeholder="e.g. 55406"
            sx={{ mb: 3 }}
          />

          {/* Show Weather Data */}
          {loading && <Typography color="primary">Loading weather data...</Typography>}
          {error && <Typography color="error">{error}</Typography>}
          {weatherData && weatherData.temperature && (
            <Typography sx={{ mb: 3 }}>
              Temperature: {weatherData.temperature}°F
            </Typography>
          )}

          {/* Submit Button */}
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={!zip || !selectedHorseId}
          >
            Get Recommendation
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Dashboard;

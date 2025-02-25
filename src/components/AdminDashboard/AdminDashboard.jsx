import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import { Grid, Card, CardContent, CardMedia, Typography, Button, Box } from '@mui/material';

const AdminDashboard = () => {
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const navigate = useNavigate();
  const user = useStore((store) => store.user);

  useEffect(() => {
    fetchHorses();
  }, []);

  return (
    <Box sx={{ p: 6 }}>
      <Typography variant="h5" gutterBottom>
        Welcome, barn manager!
      </Typography>
<br></br>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={() => navigate('/admin/add-horse')}
        sx={{ mb: 3 }}
      >
        Add Horse
      </Button>

      <Grid container spacing={3}>
        {horses.map((horse) => (
          <Grid item xs={12} sm={6} md={4} key={horse.id}>
            <Card sx={{ background: "#1e1e1e", color: "white", padding: 1 }}>
              <CardMedia
                component="img"
                height="140"
                image={`/assets/horses/${horse.horse_name.toLowerCase()}.jpg`} // Ensure images exist
                alt={horse.horse_name}
                sx={{ objectFit: "cover" }} // Ensures images are not tiny
              />
              <CardContent>
                <Typography variant="h6">{horse.horse_name}</Typography>
                <Typography variant="body2">Owner: {horse.owner}</Typography>
                <Typography variant="body2">Clipped: {horse.clipped_status ? 'Yes' : 'No'}</Typography>
              </CardContent>
              <Button 
                variant="outlined" 
                sx={{ m: 1, color: "#20c997", borderColor: "#20c997" }}
                onClick={() => navigate(`/admin/update-horse/${horse.id}`)}
              >
                Edit
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;

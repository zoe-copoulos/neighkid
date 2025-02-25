import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography, Container } from '@mui/material';

const AdminDashboard = () => {
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHorses();
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={() => navigate('/admin/add-horse')} 
        sx={{ marginBottom: 2 }}
      >
        Add Horse
      </Button>

      <Grid container spacing={3}>
        {horses.map((horse) => (
          <Grid item xs={12} sm={6} md={4} key={horse.id}>
            <Card sx={{ maxWidth: 345 }}>
              {/* Placeholder Image - You can replace it with actual images */}
              <CardMedia
                component="img"
                height="140"
                image="https://via.placeholder.com/300x140" 
                alt={horse.horse_name}
              />
              <CardContent>
                <Typography variant="h6" component="div">
                  {horse.horse_name}
                </Typography>
                <Typography color="text.secondary">
                  Owner: {horse.owner}
                </Typography>
                <Typography color="text.secondary">
                  Clipped: {horse.clipped_status ? "Yes" : "No"}
                </Typography>
              </CardContent>
              <CardActions>
                <Button 
                  size="small" 
                  variant="outlined" 
                  onClick={() => navigate(`/admin/update-horse/${horse.id}`)}
                >
                  Edit
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AdminDashboard;

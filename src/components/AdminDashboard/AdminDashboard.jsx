import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../zustand/store';
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
} from '@mui/material';

const AdminDashboard = () => {
  const fetchHorses = useStore((store) => store.fetchHorses);
  const horses = useStore((store) => store.horses);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHorses();
  }, []);

  return (
    <Box sx={{ p: 6 }}>
      <Typography variant="h5" gutterBottom>
        Welcome, Barn Manager!
      </Typography>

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
            <Card
              sx={{ background: '#1e1e1e', color: 'white', borderRadius: 2 }}
            >
              <CardMedia
                component="img"
                height="275"
                image={horse.pic || '/images/headclipart.jpg'}
                alt={horse.horse_name}
                sx={{ objectFit: 'cover', borderRadius: '8px 8px 0 0' }} // Rounded top corners
              />
              <CardContent>
                <Typography variant="h6">{horse.horse_name}</Typography>
                <Typography variant="body2">Owner: {horse.owner}</Typography>
                <Typography variant="body2">
                  Clipped: {horse.clipped_status ? 'Yes' : 'No'}
                </Typography>
              </CardContent>
              <Button
                variant="contained"
                sx={{
                  m: 1,
                  bgcolor: 'primary',
                  '&:hover': { bgcolor: 'secondary' },
                }}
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

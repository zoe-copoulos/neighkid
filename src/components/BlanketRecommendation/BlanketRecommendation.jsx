import { useEffect } from 'react';
import useStore from '../../zustand/store';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Box,
} from '@mui/material';

const BlanketRecommendation = () => {
  const recommendation = useStore((store) => store.recommendation);
  const fetchRecommendation = useStore((store) => store.fetchRecommendation);
  const loading = useStore((store) => store.loading);
  const temperature = useStore((store) => store.temperature);
  const error = useStore((store) => store.error);
  const zip = useStore((store) => store.zip);
  const selectedHorseId = useStore((store) => store.selectedHorseId);
  const horseName = selectedHorseId.horse_name;

  useEffect(() => {
    if (zip && selectedHorseId) {
      fetchRecommendation();
    }
  }, [zip, selectedHorseId]);

  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        mt: 5,
      }}
    >
      <Typography variant="h4" gutterBottom>
        Blanket Recommendation
      </Typography>

      {/* Show loading spinner */}
      {loading && <CircularProgress color="primary" />}

      {/* Show error message if there's an error */}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Show recommendation only when not loading or error */}
      {!loading && !error && (
        <Card sx={{ maxWidth: 500, p: 2, borderRadius: 2, mt: 3 }}>
          <CardContent>
            <Typography variant="h6">
              Temperature: {Math.round(temperature)}°F
            </Typography>
            <Typography variant="h6" color="primary">
              Recommended Blanket: {recommendation}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default BlanketRecommendation;

import { useState, useEffect } from 'react';
import useStore from '../../zustand/store';
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
} from '@mui/material';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const register = useStore((state) => state.register);
  const errorMessage = useStore((state) => state.authErrorMessage);
  const setAuthErrorMessage = useStore((state) => state.setAuthErrorMessage);

  useEffect(() => {
    return () => {
      setAuthErrorMessage('');
    };
  }, []);

  const handleRegister = (event) => {
    event.preventDefault();
    register({ username, password });
  };

  return (
    <Container maxWidth="xs">
      <Paper
        elevation={4}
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
        <Typography variant="h5" gutterBottom>
          Create an Account
        </Typography>

        {errorMessage && (
          <Typography color="error" variant="body1" sx={{ mb: 2 }}>
            {errorMessage}
          </Typography>
        )}

        <Box component="form" onSubmit={handleRegister} sx={{ width: '100%' }}>
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            margin="normal"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            InputProps={{ sx: { color: 'white' } }}
            InputLabelProps={{ sx: { color: 'white' } }}
            sx={{ backgroundColor: '#2c2c2c', borderRadius: 1 }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{ sx: { color: 'white' } }}
            InputLabelProps={{ sx: { color: 'white' } }}
            sx={{ backgroundColor: '#2c2c2c', borderRadius: 1 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 3, py: 1, fontSize: '1rem', fontWeight: 'bold' }}
          >
            Register
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default RegisterPage;

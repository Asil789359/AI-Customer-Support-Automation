import React, { useState } from 'react';
import { Box, Button, TextField, Paper, Typography, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';

const Login = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated, setUser, setToken } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // TODO: Implement actual login with backend
      // For now, mock login
      if (email && password) {
        localStorage.setItem('token', 'mock-token');
        setToken('mock-token');
        setUser({ email, name: 'User' });
        setIsAuthenticated(true);
        navigate('/');
      } else {
        setError('Please fill in all fields');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <Paper sx={{ padding: '32px', width: '100%', maxWidth: '400px' }}>
          <Typography variant="h4" align="center" gutterBottom>
            AI Customer Support
          </Typography>
          <Typography variant="subtitle1" align="center" color="textSecondary" sx={{ marginBottom: '24px' }}>
            Sign in to your account
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />

            {error && (
              <Typography color="error" sx={{ marginTop: '12px' }}>
                {error}
              </Typography>
            )}

            <Button
              fullWidth
              variant="contained"
              sx={{ marginTop: '24px', padding: '10px' }}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;

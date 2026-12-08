
import { useState, type ChangeEvent, type FormEvent } from 'react';
import axios from 'axios';

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment
} from '@mui/material';

import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';

interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface RegisterProps {
  onLoginPage: () => void;
}

const initialForm: RegisterForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
};

function Register({ onLoginPage }: RegisterProps) {
  const [form, setForm] = useState<RegisterForm>(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        form
      );

      setSuccess('Account created successfully! Redirecting to login...');
      setForm(initialForm);

      setTimeout(() => {
        onLoginPage();
      }, 1500);

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.detail ||
          err.response?.data?.message ||
          'Registration failed. Please try again.'
        );
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2.5
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: `
          radial-gradient(circle at 15% 20%, rgba(37,99,235,0.22), transparent 35%),
          radial-gradient(circle at 85% 80%, rgba(59,130,246,0.16), transparent 35%),
          linear-gradient(135deg, #0f172a, #172554)
        `,
        p: 2
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 500,
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          background: '#ffffff',
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: '0 25px 70px rgba(0,0,0,0.25)'
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Box
            sx={{
              width: 62,
              height: 62,
              mx: 'auto',
              mb: 1.5,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              boxShadow: '0 8px 20px rgba(37,99,235,0.25)'
            }}
          >
            <DirectionsCarFilledRoundedIcon sx={{ fontSize: 35 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              letterSpacing: '-1.5px',
              color: '#172033'
            }}
          >
            AutoMarket
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1, fontSize: 14 }}
          >
            Join our vehicle marketplace
          </Typography>
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            mb: 0.7,
            color: '#172033'
          }}
        >
          Create your account
        </Typography>

        <Typography
          sx={{
            color: '#64748b',
            fontSize: 14,
            mb: 2
          }}
        >
          Fill in your details to get started.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
            {success}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 1.5
            }}
          >
            <TextField
              fullWidth
              required
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              autoComplete="given-name"
              sx={inputStyle}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonRoundedIcon color="action" />
                    </InputAdornment>
                  )
                }
              }}
            />

            <TextField
              fullWidth
              required
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              autoComplete="family-name"
              sx={inputStyle}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonRoundedIcon color="action" />
                    </InputAdornment>
                  )
                }
              }}
            />
          </Box>

          <TextField
            fullWidth
            required
            margin="normal"
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            sx={inputStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailRoundedIcon color="action" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            fullWidth
            required
            margin="normal"
            label="Phone number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            sx={inputStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneRoundedIcon color="action" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            fullWidth
            required
            margin="normal"
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            helperText="At least 6 characters"
            sx={inputStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockRoundedIcon color="action" />
                  </InputAdornment>
                )
              }
            }}
          />

          <TextField
            fullWidth
            required
            margin="normal"
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            sx={inputStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockRoundedIcon color="action" />
                  </InputAdornment>
                )
              }
            }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 2.5,
              fontSize: 15,
              fontWeight: 800,
              textTransform: 'none',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              boxShadow: '0 7px 18px rgba(37,99,235,0.22)',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb, #1e40af)',
                boxShadow: '0 9px 22px rgba(37,99,235,0.3)'
              }
            }}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </Box>

        <Typography
          sx={{
            textAlign: 'center',
            mt: 3,
            color: '#94a3b8',
            fontSize: 11
          }}
        >
          © 2026 AutoMarket. All rights reserved.
        </Typography>
      </Paper>
    </Box>
  );
}

export default Register;

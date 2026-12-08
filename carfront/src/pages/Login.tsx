
import { useState, type FormEvent } from 'react';

import {
    Alert,
    Box,
    Button,
    Paper,
    TextField,
    Typography,
    InputAdornment
} from '@mui/material';

import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';

import { loginUser } from '../api/authapi';

interface LoginProps {
    onLogin: (token: string) => void;
    onRegister: () => void;
}

function Login({ onLogin, onRegister }: LoginProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            const token = await loginUser(email, password);
            onLogin(token);
        } catch (err: unknown) {
            console.error('Login error:', err);
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
                background: `
          radial-gradient(circle at 15% 20%, rgba(37,99,235,0.22), transparent 35%),
          radial-gradient(circle at 85% 80%, rgba(59,130,246,0.16), transparent 35%),
          linear-gradient(135deg, #0f172a, #172554)
        `
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: 440,
                    p: { xs: 3, sm: 4.5 },
                    borderRadius: 4,
                    background: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.3)',
                    boxShadow: '0 25px 70px rgba(0,0,0,0.25)'
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 3.5 }}>
                    <Box
                        sx={{
                            width: 68,
                            height: 68,
                            mx: 'auto',
                            mb: 2,
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ffffff',
                            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                            boxShadow: '0 8px 20px rgba(37,99,235,0.25)'
                        }}
                    >
                        <DirectionsCarFilledRoundedIcon sx={{ fontSize: 38 }} />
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
                        sx={{
                            mt: 1,
                            color: '#64748b',
                            fontSize: 14
                        }}
                    >
                        Your next car starts here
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
                    Welcome back
                </Typography>

                <Typography
                    sx={{
                        color: '#64748b',
                        fontSize: 14,
                        mb: 3
                    }}
                >
                    Sign in to access your AutoMarket account.
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleLogin}>
                    <TextField
                        fullWidth
                        label="Email address"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        margin="normal"
                        required
                        autoComplete="email"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailRoundedIcon color="action" />
                                    </InputAdornment>
                                )
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2.5
                            }
                        }}
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        margin="normal"
                        required
                        autoComplete="current-password"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockRoundedIcon color="action" />
                                    </InputAdornment>
                                )
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 2.5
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
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mt: 3,
                        justifyContent: 'center'
                    }}
                >
                    <Typography sx={{ color: '#64748b', fontSize: 14 }}>
                        Don't have an account?
                    </Typography>

                    <Button
                        onClick={onRegister}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 800,
                            color: '#2563eb'
                        }}
                    >
                        Create account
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

export default Login;

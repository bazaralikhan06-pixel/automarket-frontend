
import { useEffect, useState } from 'react';

import {
    Alert,
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Divider,
    Typography
} from '@mui/material';

import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';

import { getProfile, type UserProfile } from '../api/authapi';

function Profile() {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getProfile()
            .then((data) => setProfile(data))
            .catch((err: unknown) => {
                console.error('Profile error:', err);
                setError('Could not load profile. Please sign in again.');
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: 300
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return <Alert severity="error">{error}</Alert>;
    }

    if (!profile) {
        return null;
    }

    const initials = `${profile.firstName?.[0] || ''}${profile.lastName?.[0] || ''}`
        .toUpperCase();

    const fields = [
        {
            label: 'First Name',
            value: profile.firstName,
            icon: <PersonRoundedIcon />
        },
        {
            label: 'Last Name',
            value: profile.lastName,
            icon: <PersonRoundedIcon />
        },
        {
            label: 'Email Address',
            value: profile.email,
            icon: <EmailRoundedIcon />
        },
        {
            label: 'Phone Number',
            value: profile.phone,
            icon: <PhoneRoundedIcon />
        },
        {
            label: 'Account Role',
            value: profile.role,
            icon: <SecurityRoundedIcon />
        }
    ];

    return (
        <Box sx={{ mt: 2, pb: 5, maxWidth: 1050 }}>

            {/* Page heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 850,
                        letterSpacing: '-0.8px',
                        color: '#172033'
                    }}
                >
                    My Profile
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 0.7 }}>
                    Manage your personal account information
                </Typography>
            </Box>

            {/* Profile overview */}
            <Card
                elevation={0}
                sx={{
                    borderRadius: 3,
                    border: '1px solid #e8edf4',
                    mb: 3,
                    overflow: 'hidden'
                }}
            >
                <Box
                    sx={{
                        height: 125,
                        background: 'linear-gradient(120deg, #172554, #2563eb)'
                    }}
                />

                <CardContent
                    sx={{
                        px: { xs: 2.5, sm: 4 },
                        pb: 4,
                        mt: -6
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'flex-end',
                            flexWrap: 'wrap',
                            gap: 2,
                            justifyContent: 'space-between'
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
                            <Avatar
                                sx={{
                                    width: 100,
                                    height: 100,
                                    bgcolor: '#ffffff',
                                    color: '#2563eb',
                                    border: '5px solid #ffffff',
                                    boxShadow: '0 3px 12px rgba(15,23,42,0.12)'
                                }}
                            >
                                {initials ? (
                                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                                        {initials}
                                    </Typography>
                                ) : (
                                    <PersonRoundedIcon sx={{ fontSize: 55 }} />
                                )}
                            </Avatar>

                            <Box sx={{ pb: 1 }}>
                                <Typography
                                    variant="h5"
                                    sx={{ fontWeight: 850, color: '#172033' }}
                                >
                                    {profile.firstName} {profile.lastName}
                                </Typography>

                                <Typography color="text.secondary" variant="body2">
                                    {profile.email}
                                </Typography>
                            </Box>
                        </Box>

                        <Chip
                            icon={<SecurityRoundedIcon />}
                            label={profile.role || 'USER'}
                            color="primary"
                            sx={{
                                fontWeight: 700,
                                borderRadius: 2,
                                mb: 1
                            }}
                        />
                    </Box>
                </CardContent>
            </Card>

            {/* Account information */}
            <Card
                elevation={0}
                sx={{
                    borderRadius: 3,
                    border: '1px solid #e8edf4'
                }}
            >
                <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            mb: 1
                        }}
                    >
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 2,
                                bgcolor: '#eff6ff',
                                color: '#2563eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <BadgeRoundedIcon />
                        </Box>

                        <Box>
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                                Personal Information
                            </Typography>

                            <Typography variant="caption" color="text.secondary">
                                Your registered account details
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 2.5 }} />

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, minmax(0, 1fr))'
                            },
                            columnGap: 4
                        }}
                    >
                        {fields.map((field) => (<Box
                            key={field.label}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                py: 2,
                                borderBottom: '1px solid #edf0f5',
                                minWidth: 0
                            }}
                        >
                            <Box
                                sx={{
                                    width: 42,
                                    height: 42,
                                    flexShrink: 0,
                                    borderRadius: 2,
                                    bgcolor: '#f4f6fa',
                                    color: '#64748b',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {field.icon}
                            </Box>

                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    {field.label}
                                </Typography>

                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        overflowWrap: 'anywhere'
                                    }}
                                >
                                    {field.value || 'Not provided'}
                                </Typography>
                            </Box>
                        </Box>
                        ))}
                    </Box>
                </CardContent>
            </Card>

            {/* Account security */}
            <Card
                elevation={0}
                sx={{
                    mt: 3,
                    borderRadius: 3,
                    border: '1px solid #e8edf4'
                }}
            >
                <CardContent
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        p: 3
                    }}
                >
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2,
                            bgcolor: '#ecfdf5',
                            color: '#059669',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <SecurityRoundedIcon sx={{ fontSize: 27 }} />
                    </Box>

                    <Box>
                        <Typography sx={{ fontWeight: 800 }}>
                            Account Security
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Your account is authenticated through AutoMarket login.
                        </Typography>
                    </Box>

                    <Box sx={{ ml: 'auto' }}>
                        <Chip
                            label="Authenticated"
                            color="success"
                            size="small"
                            sx={{ fontWeight: 700 }}
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}

export default Profile;

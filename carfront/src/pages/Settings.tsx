
import { useEffect, useState } from 'react';
import axios from 'axios';

import {
    Alert,
    Avatar,
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    Grid,
    IconButton,
    InputAdornment,
    Paper,
    Snackbar,
    TextField,
    Typography
} from '@mui/material';

import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import LockResetRoundedIcon from '@mui/icons-material/LockResetRounded';

import {
    getProfile,
    updateProfile,
    changePassword,
    UserProfile
} from '../api/authapi';

interface SettingsProps {
    onLogout: () => void;
}

function Settings({ onLogout }: SettingsProps) {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState<'success' | 'error'>('success');

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    });

    const showMessage = (
        text: string,
        type: 'success' | 'error' = 'success'
    ) => {
        setMessage(text);
        setMessageType(type);
    };

    const getErrorMessage = (error: unknown) => {
        if (axios.isAxiosError(error)) {
            return error.response?.data?.detail
                || error.response?.data?.message
                || error.response?.data?.error
                || error.message;
        }

        return error instanceof Error ? error.message : 'Something went wrong';
    };

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await getProfile();
                setProfile(data);
                setForm({
                    firstName: data.firstName,
                    lastName: data.lastName,
                    email: data.email,
                    phone: data.phone
                });
            } catch (error) {
                showMessage(getErrorMessage(error), 'error');
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, []);

    const handleProfileChange = (
        field: keyof typeof form,
        value: string
    ) => {
        setForm(previous => ({
            ...previous,
            [field]: value
        }));
    };

    const handleSaveProfile = async () => {
        setSaving(true);

        try {
            const updatedProfile = await updateProfile(form);

            setProfile(updatedProfile);
            setForm({
                firstName: updatedProfile.firstName,
                lastName: updatedProfile.lastName,
                email: updatedProfile.email,
                phone: updatedProfile.phone
            });

            showMessage('Profile updated successfully');
        } catch (error) {
            showMessage(getErrorMessage(error), 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            showMessage('Please fill in all password fields', 'error');
            return;
        }

        if (newPassword.length < 8) {
            showMessage('New password must contain at least 8 characters', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            showMessage('New passwords do not match', 'error');
            return;
        }

        setChangingPassword(true);

        try {
            await changePassword(currentPassword, newPassword);

            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');

            showMessage('Password changed successfully');
        } catch (error) {
            showMessage(getErrorMessage(error), 'error');
        } finally {
            setChangingPassword(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!profile) {
        return (
            <Alert severity="error">
                Could not load your profile. Please log in again.
                <Button onClick={onLogout}>Login again</Button>
            </Alert>
        );
    }

    const initials = `${profile.firstName?.[0] || ''}${profile.lastName?.[0] || ''}`.toUpperCase();

    const inputStyles = {
        '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: '#f8fafc'
        }
    };

    return (
        <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#172033' }}>
                    Settings
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                    Manage your personal information and account security
                </Typography>
            </Box>

            {/* Profile header */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: '20px',
                    border: '1px solid #e8edf4',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                }}
            >
                <Avatar
                    sx={{
                        width: 68,
                        height: 68,
                        bgcolor: '#1976d2',
                        fontSize: 24,
                        fontWeight: 800
                    }}
                >
                    {initials || <AccountCircleRoundedIcon />}
                </Avatar>

                <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        {profile.firstName} {profile.lastName}
                    </Typography>
                    <Typography color="text.secondary">
                        {profile.email}
                    </Typography>
                </Box>

                <Chip
                    label={profile.role}
                    color="primary"
                    variant="outlined"
                />
            </Paper>

            {/* Personal information */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 3 },
                    mb: 3,
                    borderRadius: '20px',
                    border: '1px solid #e8edf4'
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <PersonRoundedIcon color="primary" />
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        Personal Information
                    </Typography>
                </Box>

                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Update your personal details
                </Typography>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="First Name"
                            value={form.firstName}
                            onChange={e => handleProfileChange('firstName', e.target.value)}
                            sx={inputStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Last Name"
                            value={form.lastName}
                            onChange={e => handleProfileChange('lastName', e.target.value)}
                            sx={inputStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            value={form.email}
                            onChange={e => handleProfileChange('email', e.target.value)}
                            sx={inputStyles}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Phone Number"
                            value={form.phone}
                            onChange={e => handleProfileChange('phone', e.target.value)}
                            sx={inputStyles}
                        />
                    </Grid>
                </Grid>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                    <Button
                        variant="contained"
                        startIcon={<SaveRoundedIcon />}
                        onClick={handleSaveProfile}
                        disabled={saving}
                        sx={{
                            borderRadius: '10px',
                            px: 3,
                            py: 1.2,
                            textTransform: 'none',
                            fontWeight: 700
                        }}
                    >
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </Box>
            </Paper>

            {/* Security */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 3 },
                    mb: 3,
                    borderRadius: '20px',
                    border: '1px solid #e8edf4'
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <SecurityRoundedIcon color="primary" />
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        Security
                    </Typography>
                </Box>

                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Change your account password
                </Typography>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            fullWidth
                            label="Current Password"
                            type={showCurrentPassword ? 'text' : 'password'}
                            value={currentPassword}
                            onChange={e => setCurrentPassword(e.target.value)}
                            sx={inputStyles}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                                edge="end"
                                            >
                                                {showCurrentPassword
                                                    ? <VisibilityOffRoundedIcon />
                                                    : <VisibilityRoundedIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="New Password"
                            type={showNewPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={e => setNewPassword(e.target.value)}
                            sx={inputStyles}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowNewPassword(!showNewPassword)}
                                                edge="end"
                                            >
                                                {showNewPassword
                                                    ? <VisibilityOffRoundedIcon />
                                                    : <VisibilityRoundedIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Confirm New Password"
                            type="password"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                            sx={inputStyles}
                        />
                    </Grid>
                </Grid>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<LockResetRoundedIcon />}
                        onClick={handleChangePassword}
                        disabled={changingPassword}
                        sx={{
                            borderRadius: '10px',
                            px: 3,
                            py: 1.2,
                            textTransform: 'none',
                            fontWeight: 700
                        }}
                    >
                        {changingPassword ? 'Updating...' : 'Update Password'}
                    </Button>
                </Box>
            </Paper>

            {/* Account information */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 3 },
                    borderRadius: '20px',
                    border: '1px solid #e8edf4'
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <AccountCircleRoundedIcon color="primary" />
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        Account Information
                    </Typography>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography color="text.secondary">Account role</Typography>
                    <Typography sx={{ fontWeight: 700 }}>
                        {profile.role}
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Authentication</Typography>
                    <Chip label="Authenticated" color="success" size="small" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Button
                    color="error"
                    variant="outlined"
                    onClick={onLogout}
                    sx={{
                        borderRadius: '10px',
                        textTransform: 'none',
                        fontWeight: 700
                    }}
                >
                    Logout
                </Button>
            </Paper>

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={4000}
                onClose={() => setMessage('')}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    severity={messageType}
                    onClose={() => setMessage('')}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {message}
                </Alert>
            </Snackbar>
        </Box>
    );
}

export default Settings;

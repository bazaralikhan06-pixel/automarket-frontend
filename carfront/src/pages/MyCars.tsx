
import { useState } from 'react';

import {
    useQuery,
    useMutation,
    useQueryClient
} from '@tanstack/react-query';

import {
    Alert,
    Box,
    Card,
    CardContent,
    Chip,
    Typography,
    IconButton,
    Tooltip,
    Snackbar
} from '@mui/material';

import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';

import { getMyCars, deleteMyCar } from '../api/carapi';
import EditCar from '../components/EditCar';

function MyCars() {
    const queryClient = useQueryClient();

    const [notification, setNotification] = useState('');

    const {
        data = [],
        isLoading,
        error
    } = useQuery({
        queryKey: ['my-cars'],
        queryFn: getMyCars
    });

    const deleteMutation = useMutation({
        mutationFn: deleteMyCar,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['my-cars']
            });

            await queryClient.invalidateQueries({
                queryKey: ['cars']
            });

            setNotification('Vehicle deleted successfully');
        },

        onError: (err) => {
            console.error('Delete error:', err);
            setNotification('Could not delete vehicle');
        }
    });

    const totalValue = data.reduce(
        (sum, car) => sum + Number(car.price || 0),
        0
    );

    const formatPrice = (price: number) =>
        `${Number(price).toLocaleString('ru-RU')} ₸`;

    const handleDelete = (car: (typeof data)[number]) => {
        const confirmed = window.confirm(
            `Вы действительно хотите удалить ${car.brand} ${car.model}?`
        );

        if (!confirmed) return;

        const carId = Number(car.id);

        if (!Number.isFinite(carId) || carId <= 0) {
            setNotification('Could not identify vehicle ID');
            return;
        }

        deleteMutation.mutate(carId);
    };

    if (isLoading) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography color="text.secondary">
                    Loading your garage...
                </Typography>
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error" sx={{ mt: 2 }}>
                Could not load your cars. Check your connection.
            </Alert>
        );
    }

    return (
        <Box sx={{ mt: 2, pb: 5 }}>

            {/* Page heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 900,
                        letterSpacing: '-1px',
                        mb: 0.7
                    }}
                >
                    My Garage
                </Typography>

                <Typography color="text.secondary">
                    Manage your personal vehicle collection
                </Typography>
            </Box>

            {/* Statistics */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, minmax(0, 1fr))'
                    },
                    gap: 2.5,
                    mb: 5
                }}
            >
                {/* Total vehicles */}
                <Card
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        border: '1px solid #e8edf4',
                        background: '#ffffff'
                    }}
                >
                    <CardContent
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2.5,
                            p: 3
                        }}
                    >
                        <Box
                            sx={{
                                width: 58,
                                height: 58,
                                borderRadius: 2.5,
                                bgcolor: '#eff6ff',
                                color: '#2563eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <DirectionsCarFilledRoundedIcon
                                sx={{ fontSize: 31 }}
                            />
                        </Box>

                        <Box>
                            <Typography
                                color="text.secondary"
                                variant="body2"
                            >
                                My Vehicles
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 900 }}
                            >
                                {data.length}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Vehicles in your garage
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

                {/* Total value */}
                <Card
                    elevation={0}
                    sx={{
                        borderRadius: 3,
                        border: '1px solid #e8edf4',
                        background: '#ffffff'
                    }}
                >
                    <CardContent
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2.5,
                            p: 3
                        }}
                    >
                        <Box
                            sx={{
                                width: 58,
                                height: 58,
                                borderRadius: 2.5,
                                bgcolor: '#ecfdf5',
                                color: '#059669',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <AttachMoneyRoundedIcon sx={{ fontSize: 32 }} />
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                color="text.secondary"
                                variant="body2"
                            >
                                Total Value
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 900,
                                    overflowWrap: 'anywhere'
                                }}
                            >
                                {formatPrice(totalValue)}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Combined vehicle value
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Box>

            {/* Vehicle list heading */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 2,
                    mb: 2.5
                }}
            >
                <Box>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 900,
                            letterSpacing: '-0.5px'
                        }}
                    >
                        Your Vehicles
                    </Typography>

                    <Typography
                        color="text.secondary"
                        variant="body2"
                        sx={{ mt: 0.5 }}
                    >
                        All vehicles registered to your account
                    </Typography>
                </Box>

                <Chip
                    label={`${data.length} vehicles`}
                    color="primary"
                    sx={{
                        fontWeight: 750,
                        borderRadius: 2,
                        px: 0.5
                    }}
                />
            </Box>

            {/* Empty garage */}
            {data.length === 0 ? (
                <Card
                    elevation={0}
                    sx={{
                        textAlign: 'center',
                        p: { xs: 4, sm: 7 },
                        borderRadius: 3,
                        border: '1px solid #e8edf4'
                    }}
                >
                    <Box
                        sx={{
                            width: 85,
                            height: 85,
                            mx: 'auto',
                            borderRadius: 3,
                            bgcolor: '#eff6ff',
                            color: '#2563eb',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <DirectionsCarFilledRoundedIcon
                            sx={{ fontSize: 48 }}
                        />
                    </Box>

                    <Typography
                        variant="h6"
                        sx={{ mt: 2.5, fontWeight: 850 }}
                    >
                        Your garage is empty
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 1 }}
                    >
                        Vehicles added to your account will appear here.
                    </Typography>
                </Card>
            ) : (

                /* Vehicle cards */
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, minmax(0, 1fr))',
                            xl: 'repeat(3, minmax(0, 1fr))'
                        },
                        gap: 2.5
                    }}
                >
                    {data.map((car) => (
                        <Card
                            key={
                                car._links?.self?.href ??
                                car.id ??
                                `${car.brand}-${car.model}-${car.registrationNumber}`
                            }
                            elevation={0}
                            sx={{
                                borderRadius: 3,
                                overflow: 'hidden',
                                border: '1px solid #e8edf4',
                                background: '#ffffff',
                                transition: 'all 0.25s ease',

                                '&:hover': {
                                    transform: 'translateY(-5px)',
                                    boxShadow: '0 16px 35px rgba(15,23,42,0.09)'
                                }
                            }}
                        >

                            {/* Vehicle image */}
                            <Box
                                sx={{
                                    width: '100%',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    background: '#ffffff',
                                    lineHeight: 0
                                }}
                            >
                                {car.imageUrl ? (
                                    <Box
                                        component="img"
                                        src={car.imageUrl}
                                        alt={`${car.brand} ${car.model}`}
                                        sx={{
                                            display: 'block',
                                            width: '100%',
                                            height: 'auto',
                                            maxWidth: '100%'
                                        }}
                                    />
                                ) : (
                                    <Box
                                        sx={{
                                            width: '100%',
                                            aspectRatio: '16 / 9',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: '#e2e8f0'
                                        }}
                                    >
                                        <DirectionsCarFilledRoundedIcon
                                            sx={{ fontSize: 85, color: '#94a3b8' }}
                                        />
                                    </Box>
                                )}

                                <Chip
                                    label={car.modelYear}
                                    color="primary"
                                    size="small"
                                    sx={{
                                        position: 'absolute',
                                        top: 14,
                                        left: 14,
                                        bgcolor: '#ffffff',
                                        color: '#1d4ed8',
                                        fontWeight: 700
                                    }}
                                />
                            </Box>


                            {/* Vehicle information */}
                            <CardContent sx={{ p: 2.5 }}>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 900,
                                        letterSpacing: '-0.4px'
                                    }}
                                >
                                    {car.brand} {car.model}
                                </Typography>

                                <Typography
                                    color="text.secondary"
                                    variant="body2"
                                    sx={{ mt: 0.5, mb: 2 }}
                                >
                                    Registration: {car.registrationNumber}
                                </Typography>

                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: 900,
                                        color: '#2563eb',
                                        mb: 2
                                    }}
                                >
                                    {formatPrice(car.price)}
                                </Typography>

                                {/* Specifications */}
                                <Box
                                    sx={{
                                        display: 'flex',
                                        gap: 1,
                                        flexWrap: 'wrap',
                                        mb: 2.5
                                    }}
                                >
                                    <Chip
                                        icon={<CalendarMonthRoundedIcon />}
                                        label={car.modelYear}
                                        size="small"
                                        variant="outlined"
                                    />

                                    <Chip
                                        icon={<PaletteRoundedIcon />}
                                        label={car.color}
                                        size="small"
                                        variant="outlined"
                                    />
                                </Box>

                                {/* Actions */}
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        pt: 1.5,
                                        borderTop: '1px solid #edf0f5'
                                    }}
                                >
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{ fontWeight: 650 }}
                                    >
                                        Manage vehicle
                                    </Typography>

                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5
                                        }}
                                    >
                                        <Tooltip title="Edit vehicle">
                                            <Box>
                                                <EditCar cardata={car} />
                                            </Box>
                                        </Tooltip>

                                        <Tooltip title="Delete vehicle">
                                            <span>
                                                <IconButton
                                                    color="error"
                                                    size="small"
                                                    disabled={deleteMutation.isPending}
                                                    onClick={() => handleDelete(car)}
                                                    sx={{
                                                        bgcolor: '#fef2f2',
                                                        '&:hover': {
                                                            bgcolor: '#fee2e2'
                                                        }
                                                    }}
                                                >
                                                    <DeleteOutlineRoundedIcon />
                                                </IconButton>
                                            </span>
                                        </Tooltip>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            )}

            {/* Notifications */}
            <Snackbar
                open={Boolean(notification)}
                autoHideDuration={3000}
                onClose={() => setNotification('')}
                message={notification}
            />
        </Box>
    );
}

export default MyCars;

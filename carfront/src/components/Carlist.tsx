
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    InputAdornment
} from '@mui/material';

import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';

import CarDetails from '../pages/CarDetails';
import AddCar from './AddCar';

import { getCars } from '../api/carapi';
import type { CarResponse } from '../types';

function Carlist() {
    const [search, setSearch] = useState('');
    const [brandFilter, setBrandFilter] = useState('all');
    const [yearFilter, setYearFilter] = useState('all');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortOrder, setSortOrder] = useState('default');
    const [selectedCar, setSelectedCar] = useState<CarResponse | null>(null);

    const {
        data = [],
        error,
        isLoading
    } = useQuery({
        queryKey: ['cars'],
        queryFn: getCars
    });

    const brands = useMemo(
        () => [...new Set(data.map((car) => car.brand))].sort(),
        [data]
    );

    const years = useMemo(
        () =>
            [...new Set(data.map((car) => car.modelYear))]
                .sort((a, b) => b - a),
        [data]
    );

    const filteredCars = useMemo(() => {
        const result = data.filter((car) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                `${car.brand} ${car.model} ${car.color} ${car.registrationNumber}`
                    .toLowerCase()
                    .includes(searchText);

            const matchesBrand =
                brandFilter === 'all' || car.brand === brandFilter;

            const matchesYear =
                yearFilter === 'all' ||
                car.modelYear.toString() === yearFilter;

            const matchesPrice =
                maxPrice === '' || Number(car.price) <= Number(maxPrice);

            return (
                matchesSearch &&
                matchesBrand &&
                matchesYear &&
                matchesPrice
            );
        });

        if (sortOrder === 'priceAsc') {
            result.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (sortOrder === 'priceDesc') {
            result.sort((a, b) => Number(b.price) - Number(a.price));
        }

        return result;
    }, [data, search, brandFilter, yearFilter, maxPrice, sortOrder]);

    const totalValue = data.reduce(
        (sum, car) => sum + (Number(car.price) || 0),
        0
    );

    const formatPrice = (price: number) =>
        `${Number(price).toLocaleString('ru-RU')} ₸`;

    const resetFilters = () => {
        setSearch('');
        setBrandFilter('all');
        setYearFilter('all');
        setMaxPrice('');
        setSortOrder('default');
    };

    if (isLoading) {
        return (
            <Typography sx={{ p: 3 }}>
                Loading vehicles...
            </Typography>
        );
    }

    if (error) {
        return (
            <Alert severity="error">
                Could not load vehicles. Check your connection and authorization.
            </Alert>
        );
    }

    if (selectedCar) {
        return (
            <CarDetails
                car={selectedCar}
                onBack={() => setSelectedCar(null)}
            />
        );
    }

    return (
        <Box sx={{ mt: 2, pb: 5 }}>

            {/* Page heading */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    flexWrap: 'wrap',
                    gap: 2,
                    mb: 4
                }}
            >
                <Box>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 850,
                            letterSpacing: '-1px',
                            mb: 0.7
                        }}
                    >
                        Dashboard
                    </Typography>

                    <Typography color="text.secondary">
                        Welcome to your vehicle marketplace
                    </Typography>
                </Box>

                <AddCar />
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
                                width: 55,
                                height: 55,
                                borderRadius: 2.5,
                                bgcolor: '#eff6ff',
                                color: '#2563eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <DirectionsCarFilledRoundedIcon sx={{ fontSize: 29 }} />
                        </Box>

                        <Box>
                            <Typography color="text.secondary" variant="body2">
                                Total Vehicles
                            </Typography>

                            <Typography variant="h4" sx={{ fontWeight: 800 }}>
                                {data.length}
                            </Typography>

                            <Typography variant="caption" color="text.secondary">
                                Vehicles in marketplace
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>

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
                                width: 55,
                                height: 55,
                                borderRadius: 2.5,
                                bgcolor: '#ecfdf5',
                                color: '#059669',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 28,
                                fontWeight: 800
                            }}
                        >
                            ₸
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography color="text.secondary" variant="body2">
                                Inventory Value
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{ fontWeight: 800, overflowWrap: 'anywhere' }}
                            >
                                {formatPrice(totalValue)}
                            </Typography>

                            <Typography variant="caption" color="text.secondary">
                                Combined vehicle value
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Box>

            {/* Marketplace heading */}
            <Box sx={{ mb: 2.5 }}>
                <Typography
                    variant="h5"
                    sx={{ fontWeight: 850, letterSpacing: '-0.5px' }}
                >
                    Vehicle Marketplace
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    Find your next car from our available vehicles
                </Typography>
            </Box>

            {/* Search and filters */}
            <Card
                elevation={0}
                sx={{
                    p: 2.5,
                    mb: 3,
                    borderRadius: 3,
                    border: '1px solid #e8edf4'
                }}
            >
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, minmax(0, 1fr))',
                            lg: '2fr 1fr 1fr 1.3fr 1.3fr auto'
                        },
                        gap: 1.5,
                        alignItems: 'center'
                    }}
                >
                    {/* Search */}
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search brand, model..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchRoundedIcon color="action" />
                                    </InputAdornment>
                                )
                            }
                        }}
                    />

                    {/* Brand filter */}
                    <FormControl fullWidth size="small">
                        <InputLabel>Brand</InputLabel>

                        <Select
                            value={brandFilter}
                            label="Brand"
                            onChange={(event) => setBrandFilter(event.target.value)}
                        >
                            <MenuItem value="all">All brands</MenuItem>

                            {brands.map((brand) => (
                                <MenuItem key={brand} value={brand}>
                                    {brand}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Year filter */}
                    <FormControl fullWidth size="small">
                        <InputLabel>Year</InputLabel>

                        <Select
                            value={yearFilter}
                            label="Year"
                            onChange={(event) => setYearFilter(event.target.value)}
                        >
                            <MenuItem value="all">All years</MenuItem>

                            {years.map((year) => (
                                <MenuItem key={year} value={year.toString()}>
                                    {year}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Maximum price */}
                    <TextField
                        fullWidth
                        size="small"
                        type="number"
                        label="Maximum price (₸)"
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(event.target.value)}
                        slotProps={{
                            htmlInput: { min: 0 }
                        }}
                    />

                    {/* Sorting */}
                    <FormControl fullWidth size="small">
                        <InputLabel>Sort by price</InputLabel>

                        <Select
                            value={sortOrder}
                            label="Sort by price"
                            onChange={(event) => setSortOrder(event.target.value)}
                        >
                            <MenuItem value="default">Default</MenuItem>
                            <MenuItem value="priceAsc">Cheapest first</MenuItem>
                            <MenuItem value="priceDesc">Most expensive first</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Reset */}
                    <Button
                        onClick={resetFilters}
                        startIcon={<RestartAltRoundedIcon />}
                        sx={{
                            height: 40,
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700
                        }}
                    >
                        Reset
                    </Button>
                </Box>
            </Card>

            {/* Results count */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    Showing <b>{filteredCars.length}</b> of {data.length} vehicles
                </Typography>
            </Box>

            {/* Vehicle cards */}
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
                {filteredCars.map((car) => (
                    <Card
                        key={car._links.self.href}
                        elevation={0}
                        sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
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
                        {/* Car image */}
                        <Box
                            onClick={() => setSelectedCar(car)}
                            sx={{
                                width: '100%',
                                height: 230,
                                flexShrink: 0,
                                position: 'relative',
                                cursor: 'pointer',
                                overflow: 'hidden',
                                backgroundColor: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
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
                                        background: '#e2e8f0',
                                        lineHeight: 1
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

                        <CardContent sx={{ p: 2.5 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 850,
                                    letterSpacing: '-0.3px'
                                }}
                            >
                                {car.brand} {car.model}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                variant="body2"
                                sx={{ mt: 0.5, mb: 2 }}
                            >
                                {car.registrationNumber}
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{
                                    color: '#2563eb',
                                    fontWeight: 850,
                                    mb: 2
                                }}
                            >
                                {formatPrice(car.price)}
                            </Typography>

                            {/* Specifications */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: 1,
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

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={() => setSelectedCar(car)}
                                sx={{
                                    borderRadius: 2,
                                    py: 1.2,
                                    fontWeight: 750,
                                    mt: 'auto',
                                    textTransform: 'none',
                                    bgcolor: '#2563eb',
                                    '&:hover': {
                                        bgcolor: '#1d4ed8'
                                    }
                                }}
                            >
                                View Details
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {/* Empty state */}
            {filteredCars.length === 0 && (
                <Card
                    elevation={0}
                    sx={{
                        textAlign: 'center',
                        p: 6,
                        mt: 2,
                        borderRadius: 3,
                        border: '1px solid #e8edf4'
                    }}
                >
                    <DirectionsCarFilledRoundedIcon
                        sx={{ fontSize: 65, color: '#94a3b8' }}
                    />

                    <Typography variant="h6" sx={{ mt: 2, fontWeight: 800 }}>
                        No vehicles found
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Try changing your search or filters.
                    </Typography>

                    <Button onClick={resetFilters} sx={{ mt: 2 }}>
                        Clear filters
                    </Button>
                </Card>
            )}
        </Box>
    );
}

export default Carlist;

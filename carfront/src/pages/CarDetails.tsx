
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Typography
} from '@mui/material';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';

import type { CarResponse } from '../types';
import { getSeller, claimCar } from '../api/carapi';

type CarDetailsProps = {
  car: CarResponse;
  onBack: () => void;
};

function CarDetails({ car, onBack }: CarDetailsProps) {
  const queryClient = useQueryClient();
  const carUrl = car._links.self.href;

  const {
    data: seller,
    isLoading,
    error
  } = useQuery({
    queryKey: ['seller', carUrl],
    queryFn: () => getSeller(carUrl)
  });

  const claimMutation = useMutation({
    mutationFn: () => {
      const id = Number(carUrl.split('/').filter(Boolean).pop());

      if (!Number.isInteger(id) || id <= 0) {
        throw new Error('Invalid car ID');
      }

      return claimCar(id);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['seller', carUrl]
      });
    }
  });

  const specifications: Array<[string, string | number]> = [
    ['Brand', car.brand],
    ['Model', car.model],
    ['Model year', car.modelYear],
    ['Color', car.color],
    ['Registration number', car.registrationNumber]
  ];

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto', pb: 5 }}>
      <Button
        startIcon={<ArrowBackRoundedIcon />}
        onClick={onBack}
        sx={{ mb: 3 }}
      >
        Back to vehicles
      </Button>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.5fr 1fr' },
          gap: 3,
          alignItems: 'start'
        }}
      >
        <Card elevation={0} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <Box
            sx={{
              height: { xs: 230, md: 380 },
              bgcolor: '#e9eef5',
              background: car.imageUrl
                ? `url("${car.imageUrl}") center / cover no-repeat`
                : 'linear-gradient(135deg, #dbeafe, #e2e8f0)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {!car.imageUrl && (
              <DirectionsCarFilledRoundedIcon
                sx={{ fontSize: 100, color: '#94a3b8' }}
              />
            )}
          </Box>

          <CardContent sx={{ p: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              {car.brand} {car.model}
            </Typography>

            <Typography color="text.secondary">
              {car.modelYear} · {car.color}
            </Typography>

            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: '#1976d2', mt: 3 }}
            >
              {Number(car.price).toLocaleString('en-US')} ₸
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Vehicle specifications
            </Typography>

            {specifications.map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 2,
                  py: 1.5,
                  borderBottom: '1px solid #edf0f5'
                }}
              >
                <Typography color="text.secondary">{label}</Typography>
                <Typography sx={{ fontWeight: 600, textAlign: 'right' }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>

        <Card
          elevation={0}
          sx={{ borderRadius: 3, border: '1px solid #e8edf4' }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
              Seller information
            </Typography>

            {isLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
              </Box>
            )}

            {Boolean(error) && (
              <Box>
                <Alert severity="warning" sx={{ mb: 2 }}>
                  Seller information is unavailable. If this is your vehicle,
                  you can link it to your account.
                </Alert>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={() => claimMutation.mutate()}
                  disabled={claimMutation.isPending}
                >
                  {claimMutation.isPending
                    ? 'Linking vehicle...'
                    : 'Link Vehicle to My Account'}
                </Button>

                {claimMutation.isError && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {claimMutation.error instanceof Error
                      ? claimMutation.error.message
                      : 'Could not link vehicle. It may already have an owner.'}
                  </Alert>
                )}
              </Box>
            )}

            {seller && (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Avatar sx={{ width: 58, height: 58, bgcolor: '#1976d2' }}>
                    <PersonRoundedIcon />
                  </Avatar>

                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>
                      {seller.firstName} {seller.lastName}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      AutoMarket seller
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 2 }}>
                  <PhoneRoundedIcon color="action" />
                  <Typography>{seller.phone}</Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 3 }}>
                  <EmailRoundedIcon color="action" />
                  <Typography sx={{ overflowWrap: 'anywhere' }}>
                    {seller.email}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  href={`https://wa.me/${seller.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ py: 1.3 }}
                >
                  Contact Seller on WhatsApp
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default CarDetails;

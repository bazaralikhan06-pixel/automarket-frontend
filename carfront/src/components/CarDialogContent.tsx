
import type { ChangeEvent } from 'react';

import {
  Box,
  DialogContent,
  TextField,
  Typography
} from '@mui/material';

import DirectionsCarFilledRoundedIcon from '@mui/icons-material/DirectionsCarFilledRounded';

import type { Car } from '../types';

type DialogFormProps = {
  car: Car;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function CarDialogContent({ car, handleChange }: DialogFormProps) {
  return (
    <DialogContent>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Enter vehicle information and add a photo.
      </Typography>

      <TextField
        label="Brand"
        name="brand"
        value={car.brand}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        placeholder="e.g. BMW"
      />

      <TextField
        label="Model"
        name="model"
        value={car.model}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        placeholder="e.g. 530i"
      />

      <TextField
        label="Color"
        name="color"
        value={car.color}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        placeholder="e.g. Black"
      />

      <TextField
        label="Year"
        name="modelYear"
        type="number"
        value={car.modelYear}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        slotProps={{
          htmlInput: {
            min: 1900,
            max: 2100
          }
        }} />

      <TextField
        label="Registration Number"
        name="registrationNumber"
        value={car.registrationNumber}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        placeholder="e.g. 777ABC02"
      />

      <TextField
        label="Price (KZT)"
        name="price"
        type="number"
        value={car.price}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
        slotProps={{
          htmlInput: {
            min: 1
          }
        }} />

      <Box sx={{ mt: 2 }}>
        <TextField
          label="Car Image URL"
          name="imageUrl"
          value={car.imageUrl ?? ''}
          onChange={handleChange}
          fullWidth
          margin="normal"
          placeholder="https://example.com/car.jpg"
          helperText="Paste a direct link to the vehicle image."
        />
      </Box>

      {/* Image preview */}
      <Box
        sx={{
          mt: 2,
          height: 190,
          borderRadius: 2,
          overflow: 'hidden',
          backgroundColor: '#edf2f7',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {car.imageUrl ? (
          <Box
            component="img"
            src={car.imageUrl}
            alt={`${car.brand} ${car.model}`}
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            onLoad={(event) => {
              event.currentTarget.style.display = 'block';
            }}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <Box sx={{ textAlign: 'center', color: '#94a3b8' }}>
            <DirectionsCarFilledRoundedIcon sx={{ fontSize: 55 }} />
            <Typography variant="body2">
              Image preview will appear here
            </Typography>
          </Box>
        )}
      </Box>
    </DialogContent>
  );
}

export default CarDialogContent;

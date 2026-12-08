
import { useState, type ChangeEvent } from 'react';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

import EditIcon from '@mui/icons-material/Edit';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Car, CarResponse } from '../types';
import { updateMyCar } from '../api/carapi';
import CarDialogContent from './CarDialogContent';

type FormProps = {
  cardata: CarResponse;
};

type UpdateCarVariables = {
  carId: number;
  car: Car;
};

function EditCar({ cardata }: FormProps) {
  const [open, setOpen] = useState(false);

  const [car, setCar] = useState<Car>({
    brand: '',
    model: '',
    color: '',
    registrationNumber: '',
    modelYear: 2026,
    price: 0,
    imageUrl: ''
  });

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: ({ carId, car }: UpdateCarVariables) =>
      updateMyCar(carId, car),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cars'] });
      await queryClient.invalidateQueries({ queryKey: ['my-cars'] });

      setOpen(false);
      alert('Vehicle updated successfully!');
    },

    onError: (error) => {
      console.error('Error updating car:', error);
      alert('Could not update vehicle. Check that you own this car.');
    }
  });

  const handleClickOpen = () => {
    setCar({
      brand: cardata.brand,
      model: cardata.model,
      color: cardata.color,
      registrationNumber: cardata.registrationNumber,
      modelYear: cardata.modelYear,
      price: cardata.price,
      imageUrl: cardata.imageUrl ?? ''
    });

    setOpen(true);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setCar((previous) => ({
      ...previous,
      [name]:
        name === 'modelYear' || name === 'price'
          ? Number(value)
          : value
    }));
  };

  const handleSave = () => {
    if (
      !car.brand.trim() ||
      !car.model.trim() ||
      !car.color.trim() ||
      !car.registrationNumber.trim() ||
      !car.modelYear ||
      car.price <= 0
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    const carId = Number(cardata.id);

    if (!Number.isFinite(carId) || carId <= 0) {
      alert('Invalid car ID.');
      return;
    }

    mutate({ carId, car });
  };

  return (
    <>
      <Tooltip title="Edit vehicle">
        <IconButton
          aria-label="edit"
          size="small"
          onClick={handleClickOpen}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Dialog
        open={open}
        onClose={() => !isPending && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Vehicle</DialogTitle>

        <CarDialogContent
          car={car}
          handleChange={handleChange}
        />

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={isPending}
          >
            {isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default EditCar;

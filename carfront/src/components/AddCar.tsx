
import { useState } from 'react';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { addCar } from '../api/carapi';
import type { Car } from '../types';
import CarDialogContent from './CarDialogContent';

const emptyCar: Car = {
  brand: '',
  model: '',
  color: '',
  registrationNumber: '',
  modelYear: 2026,
  price: 0,
  imageUrl: ''
};

function AddCar() {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<Car>({ ...emptyCar });

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      setCar({ ...emptyCar });
      setOpen(false);
    },
    onError: (err) => {
      console.error('Error adding car:', err);
      alert('Could not add vehicle. Please try again.');
    }
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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

    mutate(car);
  };

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        + Add Vehicle
      </Button>

      <Dialog
        open={open}
        onClose={() => !isPending && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add New Vehicle</DialogTitle>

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
            {isPending ? 'Saving...' : 'Save Vehicle'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddCar;

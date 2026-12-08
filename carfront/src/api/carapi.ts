
import axios from 'axios';
import { CarResponse, Car, CarEntry } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically attach JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = token.startsWith('Bearer ')
      ? token
      : `Bearer ${token}`;
  }

  return config;
});

// Get all marketplace cars
export const getCars = async (): Promise<CarResponse[]> => {
  const response = await api.get('/api/cars');
  return response.data._embedded?.cars ?? [];
};

export const getMyCars = async (): Promise<CarResponse[]> => {
  const response = await api.get('/api/my-cars');
  const result = response.data;

  if (Array.isArray(result)) {
    return result;
  }

  if (result?._embedded) {
    const cars = Object.values(result._embedded).find(
      (value) => Array.isArray(value)
    );

    if (Array.isArray(cars)) {
      return cars as CarResponse[];
    }
  }

  if (Array.isArray(result?.content)) {
    return result.content;
  }

  console.error('Unexpected API response:', result);
  return [];
};

// Delete a car
export const deleteCar = async (
  link: string
): Promise<CarResponse> => {
  const response = await api.delete(link);
  return response.data;
};

// Add a car to the current user's account
export const addCar = async (car: Car): Promise<void> => {
  await api.post('/api/my-cars', car);
};

// Claim an unowned car
export const claimCar = async (carId: number): Promise<void> => {
  await api.post(`/api/cars/${carId}/claim`);
};

// Update a car
export const updateCar = async (
  carEntry: CarEntry
): Promise<CarResponse> => {
  const response = await api.put(carEntry.url, carEntry.car);
  return response.data;
};

// Seller information
export type Seller = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

// Get seller information for a car
export const getSeller = async (
  carUrl: string
): Promise<Seller> => {
  const carId = carUrl.split('/').filter(Boolean).pop();

  if (!carId) {
    throw new Error('Car ID not found');
  }

  const response = await api.get(`/api/cars/${carId}/seller`);
  return response.data;
};

export const updateMyCar = async (
  carId: number,
  car: Car
): Promise<void> => {
  await api.put(`/api/my-cars/${carId}`, car);
};

export const deleteMyCar = async (
  carId: number
): Promise<void> => {
  await api.delete(`/api/my-cars/${carId}`);
};


import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

export interface UpdateProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');

  return {
    Authorization: token?.startsWith('Bearer ')
      ? token
      : `Bearer ${token}`
  };
};

export const loginUser = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/login`, {
    username: email,
    password
  });

  const token = response.headers.authorization;

  if (!token || !token.startsWith('Bearer ')) {
    throw new Error('JWT token was not received');
  }

  return token;
};

export const getProfile = async (): Promise<UserProfile> => {
  const response = await axios.get(`${API_URL}/auth/me`, {
    headers: getAuthHeaders()
  });

  return response.data;
};

export const updateProfile = async (
  data: UpdateProfileData
): Promise<UserProfile> => {
  const response = await axios.put(`${API_URL}/auth/me`, data, {
    headers: getAuthHeaders()
  });

  const newToken = response.headers.authorization;

  if (newToken?.startsWith('Bearer ')) {
    localStorage.setItem('token', newToken);
  }

  return response.data;
};

export const changePassword = async (
  currentPassword: string,
  newPassword: string
): Promise<void> => {
  await axios.put(
    `${API_URL}/auth/me/password`,
    { currentPassword, newPassword },
    { headers: getAuthHeaders() }
  );
};

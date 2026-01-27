import api from '../api/axios';

/**
 * Get all drivers (optionally filtered)
 */
export const getDrivers = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    if (filters.nationality) params.append('nationality', filters.nationality);
    if (filters.search) params.append('search', filters.search);
    if (filters.year) params.append('year', filters.year);

    const url = `/drivers/?${params.toString()}`;
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching drivers:', error);
    throw error;
  }
};


/**
 * Get specific driver
 */
export const getDriverById = async (driverId) => {
  try {
    const response = await api.get(`/drivers/${driverId}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching driver details:', error);
    throw error;
  }
};
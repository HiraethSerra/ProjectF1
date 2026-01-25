import api from '../api/axios';

/**
 * Predict race outcome for a given year and race name
 */
export const predictRace = async (year, raceName) => {
  try {
    const payload = { year, race_name: raceName };
    const response = await api.post('/ml/predict/', payload);
    return response.data;
  } catch (error) {
    console.error('Error fetching predictions:', error);
    throw error;
  }
};

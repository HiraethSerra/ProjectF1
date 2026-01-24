import api from '../api/axios';

/**
 * Get all races, optionally filtered by year
 */
export const getRaces = async (year = null) => {
  try {
    const url = year ? `/races/?year=${year}` : '/races/';
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching races:', error);
    throw error;
  }
};

/**
 * Get specific race with full results
 */
export const getRaceById = async (raceId) => {
  try {
    const response = await api.get(`/races/${raceId}/`);
    return response.data;
  } catch (error) {
    console.error('Error fetching race details:', error);
    throw error;
  }
};

/**
 * Get race results with filters
 */
export const getRaceResults = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.race) params.append('race', filters.race);
    if (filters.year) params.append('year', filters.year);
    if (filters.driver) params.append('driver', filters.driver);
    
    const url = `/results/?${params.toString()}`;
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching race results:', error);
    throw error;
  }
};

/**
 * Fetch new race data from FastF1 API
 */
export const fetchRaceData = async (year, round = null, raceName = null) => {
  try {
    const payload = { year };
    if (round) payload.round = round;
    if (raceName) payload.race_name = raceName;
    
    const response = await api.post('/races/fetch/', payload);
    return response.data;
  } catch (error) {
    console.error('Error fetching race data:', error);
    throw error;
  }
};

/**
 * Get available years from existing races
 */
export const getAvailableYears = async () => {
  try {
    const races = await getRaces();
    const years = [...new Set(races.map(race => race.year))];
    return years.sort((a, b) => b - a);
  } catch (error) {
    console.error('Error fetching years:', error);
    return [];
  }
};
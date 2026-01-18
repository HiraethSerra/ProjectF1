import { useState } from 'react';
import { fetchRaceData } from '@/services/raceService';

export default function FetchRaceModal({ onClose, onRaceFetched }) {
  const [year, setYear] = useState(2025);
  const [round, setRound] = useState('');
  const [raceName, setRaceName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success', 'error', 'info'

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!round && !raceName) {
      setMessage('Please provide either round number or race name');
      setMessageType('error');
      return;
    }

    try {
      setLoading(true);
      setMessage('Fetching race data from FastF1... This may take up to 1 minute.');
      setMessageType('info');

      const result = await fetchRaceData(
        year,
        round ? parseInt(round) : null,
        raceName || null
      );

      setMessage(`✓ ${result.message}`);
      setMessageType('success');
      
      // Clear form
      setRound('');
      setRaceName('');
      
      // Wait a bit to show success message, then close
      setTimeout(() => {
        if (onRaceFetched) onRaceFetched(result.race);
        if (onClose) onClose();
      }, 2000);
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to fetch race data';
      setMessage(`✗ ${errorMsg}`);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Fetch New Race</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl"
            disabled={loading}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="year" className="block text-sm font-medium mb-2">
              Year *
            </label>
            <input
              id="year"
              type="number"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              min="2018"
              max="2025"
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="round" className="block text-sm font-medium mb-2">
              Round Number
            </label>
            <input
              id="round"
              type="number"
              value={round}
              onChange={(e) => setRound(e.target.value)}
              min="1"
              max="24"
              placeholder="e.g., 1"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          <div className="text-center text-sm text-gray-500">OR</div>

          <div>
            <label htmlFor="raceName" className="block text-sm font-medium mb-2">
              Race Name
            </label>
            <input
              id="raceName"
              type="text"
              value={raceName}
              onChange={(e) => setRaceName(e.target.value)}
              placeholder="e.g., Bahrain Grand Prix"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {message && (
            <div className={`p-3 rounded-lg text-sm ${
              messageType === 'success' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
              messageType === 'error' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
              'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
            }`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Fetching...' : 'Fetch Race'}
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">
          First fetch may take 30-60 seconds as FastF1 downloads data
        </p>
      </div>
    </div>
  );
}
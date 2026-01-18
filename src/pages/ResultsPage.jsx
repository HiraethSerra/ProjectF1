import { Navbar } from "@/components/Navbar";
import { StarBackground } from "@/components/StarBackground";
import { useState, useEffect } from "react";
import { getRaces, getRaceById } from "@/services/raceService";
import FetchRaceModal from "../components/FetchRaceModal";

export const ResultsPage = () => {
  // State management
  const [races, setRaces] = useState([]);
  const [selectedRace, setSelectedRace] = useState(null);
  const [selectedYear, setSelectedYear] = useState("");
  const [availableYears, setAvailableYears] = useState([]);
  const [raceResults, setRaceResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFetchModal, setShowFetchModal] = useState(false);

  // Load available years on mount
  useEffect(() => {
    const loadYears = async () => {
      try {
        const allRaces = await getRaces();
        const years = [...new Set(allRaces.map(race => race.year))];
        const sortedYears = years.sort((a, b) => b - a);
        setAvailableYears(sortedYears);

        
        // Set most recent year as default
        if (sortedYears.length > 0) {
          setSelectedYear(sortedYears[0].toString());
        }
      } catch (err) {
        console.error("Error loading years:", err);
        setError("Failed to load years");
      }
    };
    loadYears();
  }, []);

  // Load races when year changes
  useEffect(() => {
    if (!selectedYear) return;

    const loadRaces = async () => {
      try {
        setLoading(true);
        setError(null);
        const yearRaces = await getRaces(parseInt(selectedYear));
        setRaces(yearRaces);

        
        // Auto-select first race if available
        if (yearRaces.length > 0) {
          setSelectedRace(yearRaces[0].id.toString());
        } else {
          setSelectedRace(null);
          setRaceResults(null);
        }
      } catch (err) {
        console.error("Error loading races:", err);
        setError("Failed to load races");
      } finally {
        setLoading(false);
      }
    };
    loadRaces();
  }, [selectedYear]);

  // Load race details when race changes
  useEffect(() => {
    if (!selectedRace) return;

    const loadRaceDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const raceData = await getRaceById(selectedRace);
        setRaceResults(raceData);
      } catch (err) {
        console.error("Error loading race details:", err);
        setError("Failed to load race results");
      } finally {
        setLoading(false);
      }
    };
    loadRaceDetails();
  }, [selectedRace]);

  const cellClass = "px-4 py-4 text-center align-middle";

  return (
    <>
      <StarBackground />
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-20">
        
        {/* Dropdowns */}
        <div className="flex flex-wrap gap-4 mb-8">
          <select
            id="yearFilter"
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 shadow-sm hover:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all cursor-pointer"
            disabled={loading || availableYears.length === 0}
          >
            {availableYears.length === 0 ? (
              <option>No years available</option>
            ) : (
              availableYears.map(year => (
                <option key={year} value={year}>
                  {year}
                </option>

              ))
            )}
          </select>

          <select
            id="raceFilter"
            value={selectedRace || ''}
            onChange={e => setSelectedRace(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 shadow-sm hover:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all cursor-pointer"
            disabled={loading || races.length === 0}
          >
            {races.length === 0 ? (
              <option>No races available</option>
            ) : (
              races.map(race => (
                <option key={race.id} value={race.id}>
                  Round {race.round}: {race.name}
                </option>
              ))
            )}
          </select>

          {/* NEW: Fetch Race Button */}
          <button
            onClick={() => setShowFetchModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-sm"
          >
            + Fetch New Race
          </button>
        </div>

        {/* NEW: Fetch Race Modal */}
        {showFetchModal && (
          <FetchRaceModal
            onClose={() => setShowFetchModal(false)}
            onRaceFetched={(newRace) => {
              // Refresh the page data
              setSelectedYear(newRace.year.toString());
              setShowFetchModal(false);
            }}
          />
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* No Data State */}
        {!loading && !error && !raceResults && (
          <div className="text-center py-8">
            <p className="text-gray-600 dark:text-gray-400">
              No race data available. Select a year and race.
            </p>
          </div>
        )}

        {/* Results Table */}
        {!loading && !error && raceResults && (
          <div className="overflow-hidden rounded-2xl shadow-lg bg-white/60 dark:bg-gray-900/40 backdrop-blur-sm border border-gray-200 dark:border-gray-800">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold">{raceResults.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">
                {raceResults.circuit} •{" "}
                {new Date(raceResults.date).toLocaleDateString()}
                {raceResults.circuit} • {new Date(raceResults.date).toLocaleDateString()}
              </p>
            </div>

            <table className="w-full table-auto border-collapse">
              <thead className="bg-red-600 dark:bg-red-700 text-white">
                <tr>
                  <th className={cellClass}>POS.</th>
                  <th className={cellClass}>NO.</th>
                  <th className={cellClass}>DRIVER</th>
                  <th className={cellClass}>TEAM</th>
                  <th className={cellClass}>PTS</th>
                  <th className={cellClass}>FASTEST LAP</th>
                </tr>
              </thead>
              <tbody>
                {raceResults.results && raceResults.results.length > 0 ? (
                  raceResults.results.map(result => (
                    <tr
                      key={result.id}
                      className="border-t border-gray-300/30 dark:border-gray-700/50 hover:bg-red-50 dark:hover:bg-red-900/40 transition-colors"
                    >
                      <td className={`${cellClass} font-bold`}>
                        {result.position}
                      </td>
                      <td className={cellClass}>
                        {result.driver.number || "N/A"}
                      </td>
                      <td className={cellClass}>
                        {result.driver.full_name ||
                          `${result.driver.first_name} ${result.driver.last_name}`}
                      </td>
                      <td className={cellClass}>
                        {result.driver.team || "N/A"}
                      </td>
                      <td className={cellClass}>{result.points}</td>
                      <td className={cellClass}>
                        {result.fastest_lap_time
                          ? `${result.fastest_lap_time.toFixed(3)}s`
                          : "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                      No results available for this race
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};
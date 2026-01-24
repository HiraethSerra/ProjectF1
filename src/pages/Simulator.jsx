import { Navbar } from "@/components/Navbar";
import { StarBackground } from "@/components/StarBackground";
import { useState, useEffect } from "react";
import { getRaces } from "@/services/raceService";

export const SimulatorPage = () => {
  const [availableYears, setAvailableYears] = useState(["2024", "2023", "2022"]);
  const [availableTracks, setAvailableTracks] = useState(["Silverstone", "Monza", "Spa", "Monaco"]);
  
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("");

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const races = await getRaces();
        if (races && races.length > 0) {
          const years = [...new Set(races.map(r => r.year))].sort((a, b) => b - a);
          const tracks = [...new Set(races.map(r => r.circuit))].sort();
          setAvailableYears(years);
          setAvailableTracks(tracks);
        }
      } catch (err) {
        console.error("Failed to load simulator data", err);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (selectedYear && selectedTrack) {
      setIsSimulating(true);
      setShowResults(false);
      setLoadingProgress(0);

      const interval = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsSimulating(false);
              setShowResults(true);
              // Mock data - Ensure 'image' key is ready for your backend
              setPredictions([
                { pos: 1, driver: "Max Verstappen", team: "Red Bull", prob: "91.2%", image: "https://media.formula1.com/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png.transform/2col-retina/image.png" },
                { pos: 2, driver: "Lando Norris", team: "McLaren", prob: "84.5%", image: "https://media.formula1.com/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png.transform/2col-retina/image.png" },
                { pos: 3, driver: "Lewis Hamilton", team: "Mercedes", prob: "76.8%", image: "https://media.formula1.com/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png.transform/2col-retina/image.png" },
                { pos: 4, driver: "Charles Leclerc", team: "Ferrari", prob: "70.1%" },
                { pos: 5, driver: "Oscar Piastri", team: "McLaren", prob: "63.4%" },
                { pos: 6, driver: "George Russell", team: "Mercedes", prob: "58.2%" },
                { pos: 7, driver: "Carlos Sainz", team: "Ferrari", prob: "52.9%" },
                { pos: 8, driver: "Sergio Perez", team: "Red Bull", prob: "45.7%" },
                { pos: 9, driver: "Fernando Alonso", team: "Aston Martin", prob: "39.1%" },
                { pos: 10, driver: "Nico Hulkenberg", team: "Haas", prob: "28.4%" },
              ]);
            }, 800);
            return 100;
          }
          return prev + 2;
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [selectedYear, selectedTrack]);

  // Helper to render Podium Cards
  const PodiumCard = ({ driver, size }) => (
    <div className={`flex flex-col items-center bg-white dark:bg-zinc-900 border-2 border-red-600 p-4 shadow-xl transform transition-all ${size === 'lg' ? 'scale-110 z-10 -mt-8' : 'scale-95 opacity-90'}`}>
      <span className={`font-black text-2xl ${size === 'lg' ? 'text-red-600' : 'text-gray-400'}`}>
        {driver.pos}
      </span>
      <img src={driver.image} alt={driver.driver} className="w-24 h-24 object-contain my-2 drop-shadow-md" />
      <h3 className="font-bold text-lg uppercase tracking-tighter">{driver.driver}</h3>
      <p className="text-xs text-gray-500 uppercase">{driver.team}</p>
      <div className="mt-2 bg-red-600 text-white text-[10px] px-2 py-0.5 font-bold rounded">
        {driver.prob} PROB
      </div>
    </div>
  );

  return (
    <>
      <StarBackground />
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-20">
        <h1 className="text-4xl font-extrabold tracking-tight text-left mb-12">Simulator</h1>

        {/* Dropdowns */}
        <div className="flex flex-wrap justify-start gap-4 mb-12">
          <select
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 hover:border-red-500 transition-all cursor-pointer"
          >
            <option value="">Select Year</option>
            {availableYears.map(year => <option key={year} value={year}>{year}</option>)}
          </select>

          <select
            value={selectedTrack}
            onChange={e => setSelectedTrack(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 hover:border-red-500 transition-all cursor-pointer"
          >
            <option value="">Select Track</option>
            {availableTracks.map(track => <option key={track} value={track}>{track}</option>)}
          </select>
        </div>

        {/* Square Loading Bar */}
        {isSimulating && (
          <div className="w-full max-w-lg mx-auto mb-20">
            <div className="w-full bg-gray-300 dark:bg-gray-700 h-2 relative">
              <div className="bg-red-600 h-2 transition-all duration-50" style={{ width: `${loadingProgress}%` }}></div>
              <div className="absolute -top-7 transition-all duration-50 flex flex-col items-center" style={{ left: `${loadingProgress}%`, transform: "translateX(-50%)" }}>
                <span className="text-sm font-semibold mb-1">{loadingProgress}%</span>
                <span className="text-3xl inline-block" style={{ transform: "scaleX(-1)" }}>{loadingProgress < 100 ? "🏎️" : "🏁"}</span>
              </div>
            </div>
          </div>
        )}

        {/* Results Podium & Table */}
        {!isSimulating && showResults && predictions.length > 0 && (
          <div className="animate-in fade-in duration-700">
            {/* Podium Section */}
            <div className="flex justify-center items-end gap-2 md:gap-8 mb-16 mt-12">
              {/* 2nd Place */}
              <PodiumCard driver={predictions[1]} size="md" />
              {/* 1st Place */}
              <PodiumCard driver={predictions[0]} size="lg" />
              {/* 3rd Place */}
              <PodiumCard driver={predictions[2]} size="md" />
            </div>

            {/* Table for P4 - P10 */}
            <div className="w-full overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-black/50">
              <table className="w-full">
                <thead className="bg-red-600 text-white font-bold">
                  <tr>
                    <th className="px-6 py-4 text-center">Pos</th>
                    <th className="px-6 py-4 text-center">Driver</th>
                    <th className="px-6 py-4 text-center">Team</th>
                    <th className="px-6 py-4 text-center">Probability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {predictions.slice(3).map((row) => (
                    <tr key={row.pos} className="hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-center font-mono font-bold text-red-600">{row.pos}</td>
                      <td className="px-6 py-4 text-center font-semibold text-gray-900 dark:text-white">{row.driver}</td>
                      <td className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">{row.team}</td>
                      <td className="px-6 py-4 text-center font-mono text-green-600 dark:text-green-400 font-bold">{row.prob}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
import { Navbar } from "@/components/Navbar";
import { StarBackground } from "@/components/StarBackground";
import { useState, useEffect } from "react";
import { predictRace } from "@/services/simService";

export const SimulatorPage = () => {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedRace, setSelectedRace] = useState("");

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    if (!selectedYear || !selectedRace) {
      alert("Please enter both year and race name");
      return;
    }

    setIsSimulating(true);
    setShowResults(false);
    setLoadingProgress(0);
    setError(null);

    // Simple loading animation
    
    let intervalId;

    // Smart loading animation
    intervalId = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev < 50) return prev + 2; // fast start
        if (prev < 90) return prev + 1; // normal

        // slow near end
        if (prev < 100) {
          return Math.random() < 0.3 ? prev + 1 : prev;
        }

        return prev; // wait at 98%
      });
    }, 80);

    try {
      const data = await predictRace(selectedYear, selectedRace);

      clearInterval(intervalId);
      setLoadingProgress(100);

      const formatted = data.map(d => {
        const lastName = d.driver_full_name.split(" ").slice(-1)[0].toLowerCase();
        return {
          pos: d.position,
          driver: d.driver_full_name,
          team: d.team || "Unknown",
          prob: (d.win_probability * 100).toFixed(1) + "%",
          //image: `/drivers/${lastName}.jpg`,
          image: d.headshot,
        };
      });

      setPredictions(formatted);
      setIsSimulating(false);
      setShowResults(true);
    } catch (err) {
      clearInterval(interval);
      setIsSimulating(false);
      setError("Failed to fetch predictions. Check console for details.");
      console.error("Prediction error:", err);
    }
  };

  // Podium Card Component
  const PodiumCard = ({ driver, size }) => (
    <div
      className={`flex flex-col items-center bg-white dark:bg-zinc-900 border-2 border-red-600 p-4 shadow-xl transform transition-all ${
        size === "lg" ? "scale-110 z-10 -mt-8" : "scale-95 opacity-90"
      }`}
    >
      <span
        className={`font-black text-2xl ${
          size === "lg" ? "text-red-600" : "text-gray-400"
        }`}
      >
        {driver.pos}
      </span>
      <img
        src={driver.image}
        alt={driver.driver}
        className="w-24 h-24 object-contain my-2 drop-shadow-md"
      />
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
        <h1 className="text-4xl font-extrabold tracking-tight text-left mb-8">Simulator</h1>

        {/* Input fields */}
        <div className="flex flex-wrap gap-4 mb-8">
          <input
            type="number"
            placeholder="Year (e.g. 2025)"
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 hover:border-red-500 transition-all"
          />
          <input
            type="text"
            placeholder="Race name (e.g. Monza)"
            value={selectedRace}
            onChange={e => setSelectedRace(e.target.value)}
            className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 hover:border-red-500 transition-all"
          />
          <button
            onClick={handlePredict}
            className="bg-red-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-700 transition-all"
          >
            Predict
          </button>
        </div>

        {/* Loading bar */}
        {isSimulating && (
          <div className="w-full max-w-lg mx-auto mb-12">
            <div className="w-full bg-gray-300 dark:bg-gray-700 h-2 relative">
              <div
                className="bg-red-600 h-2 transition-all duration-50"
                style={{ width: `${loadingProgress}%` }}
              ></div>
              <div
                className="absolute -top-7 transition-all duration-50 flex flex-col items-center"
                style={{ left: `${loadingProgress}%`, transform: "translateX(-50%)" }}
              >
                <span className="text-sm font-semibold mb-1">{loadingProgress}%</span>
                <span className="text-3xl inline-block" style={{ transform: "scaleX(-1)" }}>
                  {loadingProgress < 100 ? "🏎️" : "🏁"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && <p className="text-red-600 font-bold mb-4">{error}</p>}

        {/* Results */}
        {!isSimulating && showResults && predictions.length > 0 && (
          <div className="animate-in fade-in duration-700">
            {/* Podium */}
            <div className="flex justify-center items-end gap-2 md:gap-8 mb-16 mt-12">
              <PodiumCard driver={predictions[1]} size="md" />
              <PodiumCard driver={predictions[0]} size="lg" />
              <PodiumCard driver={predictions[2]} size="md" />
            </div>

            {/* Table for P4 - P10+ */}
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
                  {predictions.slice(3).map(row => (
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

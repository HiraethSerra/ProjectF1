import { Navbar } from "@/components/Navbar";
import DriverCard from "@/components/DriverCard";
import { useState, useEffect } from "react";
import { getDrivers } from "@/services/driverService";

// Import flags 
import nlFlag from "@/assets/flags/nl.png";
import jpFlag from "@/assets/flags/jp.png";
import gbFlag from "@/assets/flags/gb.png";
import itFlag from "@/assets/flags/it.png";
import frFlag from "@/assets/flags/fr.png";
import esFlag from "@/assets/flags/es.png";
import deFlag from "@/assets/flags/de.png";
import auFlag from "@/assets/flags/au.png";
import arFlag from "@/assets/flags/ar.png";
import brFlag from "@/assets/flags/br.png";
import mcFlag from "@/assets/flags/mc.png";
import caFlag from "@/assets/flags/ca.png";
import thFlag from "@/assets/flags/th.png";
import nzFlag from "@/assets/flags/nz.png";

// Map country codes to flag images
const flagMap = {
  'NED': nlFlag, 'NL': nlFlag,
  'JPN': jpFlag, 'JP': jpFlag,
  'GBR': gbFlag, 'GB': gbFlag,
  'ITA': itFlag, 'IT': itFlag,
  'FRA': frFlag, 'FR': frFlag,
  'ESP': esFlag, 'ES': esFlag,
  'DEU': deFlag, 'DE': deFlag,
  'AUS': auFlag, 'AU': auFlag,
  'ARG': arFlag, 'AR': arFlag,
  'BRA': brFlag, 'BR': brFlag,
  'MCO': mcFlag, 'MC': mcFlag,
  'CAN': caFlag, 'CA': caFlag,
  'THA': thFlag, 'TH': thFlag,
  'NZL': nzFlag, 'NZ': nzFlag,
};

// Team gradient colors
const teamGradients = {
  'Red Bull Racing': "linear-gradient(135deg, #001F70 0%, #0045A0 100%)",
  'Mercedes': "linear-gradient(135deg, #00A19B 0%, #006E6B 100%)",
  'Ferrari': "linear-gradient(135deg, #C80000 0%, #7A0000 100%)",
  'McLaren': "linear-gradient(135deg, #F37224 0%, #D45A00 100%)",
  'Aston Martin': "linear-gradient(135deg, #005F4A 0%, #003A2D 100%)",
  'Alpine': "linear-gradient(135deg, #0021FF 0%, #0015A5 100%)",
  'Williams': "linear-gradient(135deg, #005BBB 0%, #003B75 100%)",
  'RB': "linear-gradient(135deg, #0B1A34 0%, #12345A 100%)",
  'Kick Sauber': "linear-gradient(135deg, #00B36B 0%, #008A53 100%)",
  'Haas': "linear-gradient(135deg, #C8C8C8 0%, #8A8A8A 100%)",
};

export default function Drivers() {
  const [selectedYear, setSelectedYear] = useState("latest");
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        setLoading(true);
        const driverData = await getDrivers({
          year: selectedYear === "all" ? undefined : selectedYear,
        });
        setDrivers(driverData);
      } catch (err) {
        console.error("Error loading drivers:", err);
        setError("Failed to load drivers");
      } finally {
        setLoading(false);
      }
    };

    loadDrivers();
  }, [selectedYear]);



  if (loading) {
    return (
      <div className="min-h-screen w-full bg-background text-foreground">
        <Navbar />
        <div className="container pt-32 pb-16 text-center">
          <p className="text-gray-600 dark:text-gray-400">Loading drivers...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen w-full bg-background text-foreground">
        <Navbar />
        <div className="container pt-32 pb-16">
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Navbar />

      <div className="container pt-32 pb-16">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">F1 Drivers</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {drivers.length} driver{drivers.length !== 1 ? 's' : ''}
          </p>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="border rounded-lg px-4 py-2 bg-background text-foreground"
          >
            <option value="latest">Current season</option>
            <option value="all">All drivers</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {drivers.length === 0 ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">
                No drivers found in database
              </p>
            </div>
          ) : (
            drivers.map((driver) => (
              <DriverCard
                key={driver.id}
                firstName={driver.first_name}
                lastName={driver.last_name}
                team={driver.team || 'Unknown Team'}
                number={driver.number || 'N/A'}
                driverKey={driver.last_name.toLowerCase()}
                flagImage={flagMap[driver.nationality] || gbFlag}
                gradient={teamGradients[driver.team] || "linear-gradient(135deg, #333 0%, #666 100%)"}
                headshot={driver.headshot_url}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
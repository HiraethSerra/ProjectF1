import { Home } from "./pages/Home";
import { ResultsPage } from "./pages/ResultsPage";
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
import { NotFound } from "./pages/NotFound";
import Teams from "./pages/Teams";
import Drivers from "./pages/Drivers";
import { SimulatorPage } from "./pages/Simulator";
import './index.css';


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route index element={<Home />}/>
            <Route path="/results" element={<ResultsPage />} />
            <Route path="*" element={<NotFound />}/>
            <Route path="/teams" element={<Teams />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/simulator" element={<SimulatorPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
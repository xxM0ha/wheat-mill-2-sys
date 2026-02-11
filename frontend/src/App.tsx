import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FeasibilityProvider } from './context/FeasibilityContext';
import { WheatBreakProvider } from './context/WheatBreakContext';
import LandingPage from './pages/LandingPage';
import ZeroFlourFeasibility from './pages/ZeroFlourFeasibility';
import WheatShipmentEntry from './pages/WheatShipmentEntry';
import ResultsData from './pages/ResultsData';
import PricesPage from './pages/PricesPage';
import FlourWagesPage from './pages/FlourWagesPage';
import FlourExpensesPage from './pages/FlourExpensesPage';
import WheatBreakFeasibility from './pages/WheatBreakFeasibility';
import WBShipmentEntry from './pages/WBShipmentEntry';
import WBResultsData from './pages/WBResultsData';
import WBPricesPage from './pages/WBPricesPage';
import WBWagesPage from './pages/WBWagesPage';
import WBExpensesPage from './pages/WBExpensesPage';
import AgentsPage from './pages/AgentsPage';
import ProductionPage from './pages/ProductionPage';
import FlourReportPage from './pages/FlourReportPage';
import WBReportPage from './pages/WBReportPage';

function App() {
  return (
    <Router>
      <FeasibilityProvider>
        <WheatBreakProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            {/* Zero Flour Feasibility */}
            <Route path="/zero-flour-feasibility" element={<ZeroFlourFeasibility />} />
            <Route path="/zero-flour-feasibility/shipments" element={<WheatShipmentEntry />} />
            <Route path="/zero-flour-feasibility/results" element={<ResultsData />} />
            <Route path="/zero-flour-feasibility/prices" element={<PricesPage />} />
            <Route path="/zero-flour-feasibility/wages" element={<FlourWagesPage />} />
            <Route path="/zero-flour-feasibility/expenses" element={<FlourExpensesPage />} />
            <Route path="/zero-flour-feasibility/report" element={<FlourReportPage />} />

            {/* Wheat Break Feasibility */}
            <Route path="/wheat-break-feasibility" element={<WheatBreakFeasibility />} />
            <Route path="/wheat-break-feasibility/shipments" element={<WBShipmentEntry />} />
            <Route path="/wheat-break-feasibility/results" element={<WBResultsData />} />
            <Route path="/wheat-break-feasibility/prices" element={<WBPricesPage />} />
            <Route path="/wheat-break-feasibility/wages" element={<WBWagesPage />} />
            <Route path="/wheat-break-feasibility/expenses" element={<WBExpensesPage />} />
            <Route path="/wheat-break-feasibility/report" element={<WBReportPage />} />

            {/* Agents */}
            <Route path="/agents" element={<AgentsPage />} />

            {/* Production */}
            <Route path="/production" element={<ProductionPage />} />
          </Routes>
        </WheatBreakProvider>
      </FeasibilityProvider>
    </Router>
  );
}

export default App;

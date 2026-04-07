import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PediatricNursing from './pages/PediatricNursing';
import MaternityNursing from './pages/MaternityNursing';
import NursingAdmin from './pages/NursingAdmin';
import QualityAccreditation from './pages/QualityAccreditation';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pediatric" element={<PediatricNursing />} />
            <Route path="/maternity" element={<MaternityNursing />} />
            <Route path="/admin" element={<NursingAdmin />} />
            <Route path="/quality" element={<QualityAccreditation />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

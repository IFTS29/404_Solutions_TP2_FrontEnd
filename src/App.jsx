import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Bitacora from './pages/Bitacora';
import MarianaProfile from './pages/profiles/MarianaProfile';
import MarioProfile from './pages/profiles/MarioProfile';
import MikeProfile from './pages/profiles/MikeProfile';
import RaquelProfile from './pages/profiles/RaquelProfile';
import ValeriaProfile from './pages/profiles/ValeriaProfile';
import './styles/global.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="terminal-theme">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bitacora" element={<Bitacora />} />
            <Route path="/mariana" element={<MarianaProfile />} />
            <Route path="/mario" element={<MarioProfile />} />
            <Route path="/mike" element={<MikeProfile />} />
            <Route path="/raquel" element={<RaquelProfile />} />
            <Route path="/valeria" element={<ValeriaProfile />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

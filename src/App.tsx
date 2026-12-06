import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Coursework from './pages/Coursework';
import Gallery from './pages/Gallery';
import Resume from './pages/Resume';
import Running from './pages/Running';
import './App.css';

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="coursework" element={<Coursework />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="resume" element={<Resume />} />
          <Route path="running" element={<Running />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;

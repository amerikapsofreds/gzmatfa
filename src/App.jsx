import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CaseDetail from './pages/CaseDetail';
import Collections from './pages/Collections';
import Places from './pages/Places';
import About from './pages/About';
import Saved from './pages/Saved';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return <><ScrollToTop /><Header /><main className="app-main"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/kesfet" element={<Explore />} />
    <Route path="/dosya/:id" element={<CaseDetail />} />
    <Route path="/koleksiyonlar" element={<Collections />} />
    <Route path="/konumlar" element={<Places />} />
    <Route path="/hakkinda" element={<About />} />
    <Route path="/kaydedilenler" element={<Saved />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer /></>;
}

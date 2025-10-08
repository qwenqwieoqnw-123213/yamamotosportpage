// App.jsx (Componente principal)
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SecondaryNav from './components/SecondaryNav';
import WhatsAppCart from './components/WhatsAppCart';
import BannerInfo from './components/BannerInfo';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MotosPage from './pages/MotosPage';
import {MotoDetalle}  from './motorbyke/MotoSeleccionada';

const App = () => {
  const [motosData, setMotosData] = useState({
    all: [],
    automaticas: [],
    urbanas: [],
    deportivas: [],
    todoterreno: [],
    motocross: []
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data/database-tienda.json');
        const data = await response.json();
        setMotosData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/motos" element={<MotosPage category="all" />} />
            <Route path="/automaticas" element={<MotosPage category="automaticas" />} />
            <Route path="/urbanas" element={<MotosPage category="urbanas" />} />
            <Route path="/deportivas" element={<MotosPage category="deportivas" />} />
            <Route path="/todoterreno" element={<MotosPage category="todoterreno" />} />
            <Route path="/motocross" element={<MotosPage category="motocross" />} />
            <Route path="/especiales" element={<MotosPage category="especiales" />} />
            <Route path="/motodetalle" element={<MotoDetalle />} />
          </Routes>
    </Router>
  );
};

export default App;
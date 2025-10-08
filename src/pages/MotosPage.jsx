// pages/MotosPage.jsx
import { useEffect, useState } from 'react';
import MotosGrid from '../components/MotosGrid';
import Carousel from '../components/Carousel';
import Header from '../components/Header';
import SecondaryNav from '../components/SecondaryNav';
import WhatsAppCart from '../components/WhatsAppCart';
import BannerInfo from '../components/BannerInfo';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const MotosPage = ({ category }) => {
  const [motos, setMotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data/database-tienda.json');
        const data = await response.json();
        setMotos(data[category] || []);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [category]);

  if (loading) {
    return <div className="text-center py-8">Cargando...</div>;
  }

  

  return (
    <>
      <div className="min-h-screen flex flex-col">

      <Header />
      <main className='flex-grow'>

        <div className="min-h-screen">
          <h2 className="text-4xl font-bold text-center py-8 text-gray-600">
            {category === 'all' ? 'TODAS LAS MOTOS' : category.toUpperCase()}
          </h2>
          <MotosGrid motos={motos} />
        </div>
      </main>
      <BannerInfo />
      <ContactSection />
      <Footer />
      <WhatsAppCart />
      </div>
    </>
  );
};

export default MotosPage;
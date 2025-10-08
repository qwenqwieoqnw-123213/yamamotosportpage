import { useState, useEffect } from 'react';
import { Bike } from './bike';
import { Carrusel } from './Carrusel';
import { FooterByke } from './FooterByke';
import motos from './motos.json'

import Header from '../components/Header';
import SecondaryNav from '../components/SecondaryNav';
import WhatsAppCart from '../components/WhatsAppCart';
import BannerInfo from '../components/BannerInfo';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export function MotoDetalle() {
    const pag = localStorage.getItem('motoSeleccionada');
    if (!pag) throw new Error('No se encontró moto seleccionada');
    const dataUsed = motos[pag].data
    console.log(dataUsed)

    return (
        <>
              <div className="min-h-screen flex flex-col">
        
            <Header />
            <main className='flex-grow'>
                <div className="">
                    <Bike
                        moto={motos[pag]} />
                    <i></i>
                    <Carrusel data={dataUsed} />

                </div>
            </main>
            <ContactSection />
            <Footer />
            <WhatsAppCart />
            </div>
        </>
    );
}
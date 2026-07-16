"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Partners from '@/components/Partners';
import PlatformProcess from '@/components/PlatformProcess';
import Premind from '@/components/Premind';
import History from '@/components/History';
import Contact from '@/components/Contact';


const CamorixWebsite: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow">
                <Hero />
                <Partners />
                <PlatformProcess />
                <Premind />
                <History />
                <Contact />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default CamorixWebsite;

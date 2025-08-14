// src/app/partners/page.js
'use client';

import React from 'react';
import PartnerCard from './PartnerCard';

const partnersData = [
  {
    id: 1,
    logo: '/partners/Salvar.png',
    name: 'Cerámica Salvar',
    description: 'Los productos que distribuimos son más que solo objetos utilitarios, son el reflejo de las manos que los crean. Conoce a los artesanos que con paciencia y destreza, dan forma a la tradición y cultura local.',
    instagram: 'ceramicasalvarcr',
    facebook: 'CeramicaSalvar',
    website: 'ceramicasalvar.com',
  },
  {
    id: 2,
    logo: '/partners/PiaPottery.png',
    name: 'Pía Pottery',
    description: 'Creemos en el poder transformador de los objetos cotidianos. Creamos a mano con barro local y tiempo, cerámica inspirada en Costa Rica.',
    instagram: 'piapotterycr',
    facebook: 'Pía Pottery',
    website: 'piapottery.com',
  },
  {
    id: 3,
    logo: '/partners/Galvez.png',
    name: 'Galvez',
    description: 'Artesanía contemporánea costarricense.',
    instagram: 'galvezcr',
    facebook: 'GalvezArtesania',
    website: 'galvez.cr',
  },
  {
    id: 4,
    logo: '/partners/RanchoBrugra.png',
    name: 'Rancho Brugra',
    description: 'Rancho Brugra es un proyecto de ecoturismo, turismo étnico y producción artesanal que tiene como objetivo rescatar la historia y tradiciones de los indígenas Borucas. Nuestras manos crean arte que inspira. Rancho Brugra se encarga de compartirlas con el mundo.',
    instagram: 'ranchobrugra',
    facebook: 'RanchoBrugraCR',
    website: 'ranchobrugra.com',
  },
  {
    id: 5,
    logo: '/partners/Curba.png',
    name: 'CURBA',
    description: 'Campamento urbano, una mirada distinta de los paisajes de Costa Rica.',
    instagram: 'curbacr',
    facebook: 'CurbaCampamentoUrbano',
    website: 'curbacr.com',
  },
];

export default function PartnersPage() {
  return (
    <div>
      <div className="py-8 max-w-6xl mx-auto px-4 md:px-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-primary-background dark:text-white">
          Nuestras Marcas Aliadas
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partnersData.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
}

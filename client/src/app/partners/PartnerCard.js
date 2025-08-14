// src/app/partners/PartnerCard.js
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const InstagramIcon = () => (
  <svg className="w-6 h-6 text-accent-green hover:text-accent-green-dark cursor-pointer" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);
const FacebookIcon = () => (
  <svg className="w-6 h-6 text-accent-green hover:text-accent-green-dark cursor-pointer" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
  </svg>
);

const WebsiteIcon = () => (
  <svg className="w-6 h-6 text-accent-green hover:text-accent-green-dark cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
  </svg>
);


function PartnerCard({ partner }) {
  return (
    // Contenedor principal de la tarjeta
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 dark:bg-gray-800">

      {/* Contenedor de la Imagen */}
      <div className="flex-shrink-0 w-32 h-32 relative rounded-lg overflow-hidden bg-secondary-background dark:bg-gray-700 flex items-center justify-center">
        {/* Imagen con Next/Image */}
        <div className="relative w-[80%] h-[80%]"> {}
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            layout="fill"
            objectFit="contain"
            className=""
          />
        </div>
      </div>

      {/* Contenedor del Texto y Enlaces */}
      <div className="flex-grow text-center md:text-left flex flex-col justify-between self-stretch"> {/* self-stretch para que ocupe altura completa */}
        {/* Nombre y Descripción */}
        <div>
          <h2 className="text-xl font-semibold text-primary-background dark:text-white">{partner.name}</h2>
          <p className="text-body text-sm mt-2 dark:text-gray-300">{partner.description}</p>
        </div>

        {/* Enlaces Sociales y Web */}
        <div className="flex justify-center md:justify-start mt-4 space-x-4">
          {partner.instagram && (
            <Link href={`https://www.instagram.com/${partner.instagram}`} target="_blank" rel="noopener noreferrer" aria-label={`${partner.name} Instagram`}>
              <InstagramIcon />
            </Link>
          )}
          {partner.facebook && (
            <Link href={`https://www.facebook.com/${partner.facebook}`} target="_blank" rel="noopener noreferrer" aria-label={`${partner.name} Facebook`}>
              <FacebookIcon />
            </Link>
          )}
          {partner.website && (
            <Link href={partner.website.startsWith('http') ? partner.website : `https://${partner.website}`} target="_blank" rel="noopener noreferrer" aria-label={`${partner.name} Website`}>
              <WebsiteIcon />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default PartnerCard;
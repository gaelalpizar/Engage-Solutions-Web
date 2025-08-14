'use client';

import React from "react";
import Image from "next/image.js";
import SwiperCarousel from "../globalComponents/Carousel.jsx";
import LogInModal from "components/LogIn.jsx";
import { useSearchParams } from 'next/navigation'; 

export default function Home() {
  const images = [
    "/home/carousel-1.png",
    "/home/carousel-2.jpg",
    "/home/carousel-3.jpg",
    "/home/carousel-4.jpg",
  ];
  const descriptions = [
    "Bienvenid@ al Colibrí Artesano",
    "Más allá de las alfombras",
    "El arte de lo cotidiano",
    "Cocin-arte",
  ];

  const searchParams = useSearchParams(); 
  const loggedOut = searchParams.get('loggedOut'); 

  return (
    <div>
      {loggedOut === 'true' && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Success!</strong>
          <span className="block sm:inline"> You have successfully logged out.</span>
        </div>
      )}
      <SwiperCarousel images={images} descriptions={descriptions} />
      <div
        id="parragraph"
        className="flex items-center justify-center p-1 w-full h-1/3 bg-primary-background"
      >
        <div className="flex flex-col items-center justify-center px-20 py-6 w-full h-full bg-secondary-background rounded-lg shadow-lg">
          <p className="text-body text-center text-2xl">
            Bienvenidos a <b>El Colibrí Artesano</b>, el puente entre los
            amantes de las artesanías y los creadores locales. Nos enorgullece
            ofrecer una plataforma que conecta a los compradores con los
            artesanos más talentosos. Aquí encontrarás productos auténticos,
            creados con pasión y dedicación, respaldados por la historia y la
            cultura de quienes los elaboran.
          </p>
          <p className="text-body text-center text-2xl font-bold p-4">
            ¡Descubre productos únicos y compra directamente a los creadores!
          </p>
        </div>
      </div>
      <div id="categories" className="flex flex-col p-10">
        <h1 className="text-body text-left text-3xl font-bold p-4 w-full h-1/3 bg-primary-background">
          Categorias
        </h1>
        <div className="flex items-center justify-around p-1 w-full h-1/3 bg-primary-background">
          <div className="flex flex-col items-center justify-center m-4">
            <Image
              className="rounded-lg shadow-lg"
              src="/home/ceramic.png"
              alt="Ceramica"
              width={250}
              height={250}
            />
            <h2 className="text-lg font-bold mt-4">Cerámica</h2>
          </div>
          <div className="flex flex-col items-center justify-center m-4">
            <Image
              className="rounded-lg shadow-lg"
              src="/home/textil.png"
              alt="Ceramica"
              width={250}
              height={250}
            />
            <h2 className="text-lg font-bold mt-4">Textiles</h2>
          </div>
          <div className="flex flex-col items-center justify-center m-4">
            <Image
              className="rounded-lg shadow-lg"
              src="/home/pintura.png"
              alt="Ceramica"
              width={250}
              height={250}
            />
            <h2 className="text-lg font-bold mt-4">Pinturas</h2>
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-body text-left text-3xl font-bold p-4 w-full h-1/3 bg-primary-background">
          Nuestros vendedores
        </h1>
        <div className="flex items-center my-10 px-20 py-6 w-full h-full bg-secondary-background rounded-lg shadow-lg">
          <img
            className="mr-8 w-48 rounded-lg shadow-lg"
            src="/home/artesano.png"
            alt="Vendedor"
          />
          <p className="text-body text-left text-2xl">
            Los productos que distribuimos son más que solo objetos decorativos,
            son el reflejo de las manos que los crean. Conoce a los artesanos
            que, con paciencia y destreza, dan forma a la tradición y cultura
            local. Como don Juan, quien lleva más de 30 años trabajando la
            cerámica en su pequeño taller, creando piezas que cuentan historias
            de su pueblo.
          </p>
        </div>
      </div>
    </div>
  );
}
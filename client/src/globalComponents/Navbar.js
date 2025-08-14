// src/components/globalComponents/Navbar.js
'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LogInModal from './LogIn';
import SignUpModal from './SignUp';
import { useAuth } from 'src/providers/AuthProvider';
import { useRouter } from 'next/navigation';

function Navbar() {
    const router = useRouter();
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            if (isMobileMenuOpen) {
                toggleMobileMenu();
            }
        }
    };

    const handleClockOnUserIcon = () => {
        if (user) {
        router.push("/profile");
        } else {
        openLogin(); // triggers the login modal
        }
    };

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
                setIsMobileMenuOpen(false);
            }
        };

        if (isMobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const [isLogInOpen, setLogInOpen] = useState(false);

    const openLogin = () => setLogInOpen(true);
    const closeLogin = () => setLogInOpen(false);

    const [isSignUpOpen, setSignUpOpen] = useState(false);

    const openSignUp = () => setSignUpOpen(true);
    const closeSignUp = () => setSignUpOpen(false);

    return (
        <div className="sticky top-0 z-50">
            <div className="w-full h-[3vh] bg-accent-green"></div>

            {/* Contenedor principal del Navbar */}
            <nav className="bg-white border-gray-200 dark:bg-gray-900">
                <div className="flex items-center justify-between mx-auto max-w-screen-xl p-4">
                    {/* Formulario de búsqueda (oculto en móviles) */}
                    <form onSubmit={handleSearchSubmit} className="max-w-md mr-auto md:block hidden">
                        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                            Search
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <svg
                                    className="w-4 h-4 text-gray-500 dark:text-gray-400"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                                    />
                                </svg>
                            </div>
                            <input
                                type="search"
                                id="default-search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-secondary-background focus:ring-accent-green focus:border-accent-green dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-accent-green dark:focus:border-accent-green"
                                placeholder="Buscar productos..."
                            />
                        </div>
                    </form>

                    <Link href="/" className="self-center">
                        <Image
                            src="/logoWithName.png"
                            alt="El Colibrí Artesano Logo"
                            width={100}
                            height={50}
                            className="cursor-pointer"
                        />
                    </Link>

                    {/* Iconos de acción */}
                    <div className="flex items-center ml-auto md:flex">
                        <a href="/favorites" className="p-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="size-6 text-accent-green hover:scale-120"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </a>

                        <Link href="/shoppingCart" className="p-3">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="size-6 text-accent-green hover:scale-120"
                                >
                                    <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                                </svg>
                        </Link>

                        {/* Ícono de usuario ENLAZADO */}
                        <button onClick={handleClockOnUserIcon}
                        >
                            <a className="p-3">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="size-6 text-accent-green hover:scale-120"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </a>
                        </button>
                        <LogInModal isLogInOpen={isLogInOpen} onLogInClose={closeLogin} openSignUp={openSignUp}/>
                        <SignUpModal isOpen={isSignUpOpen} onClose={closeSignUp}/>
                        {/* Botón para el menú móvil */}
                        <button
                            onClick={toggleMobileMenu}
                            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
                            aria-label="Toggle mobile menu"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Menú de navegación secundario (desktop) */}
            <nav className="bg-primary-background dark:bg-gray-700 hidden md:block">
            <hr className="border-accent-green border-1" />
                <div className="max-w-screen-xl px-4 py-3 mx-auto">
                    <div className="flex items-center justify-center">
                        <ul className="flex w-full justify-center md:justify-between font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                            <li className="hover:scale-120">
                                <Link href="/products" className="text-body text-xl dark:text-white hover:scale-120">
                                    Productos
                                </Link>
                            </li>
                            <li className="hover:scale-120">
                                <Link href="/partners" className="text-body text-xl dark:text-white hover:scale-120">
                                    Marcas Aliadas
                                </Link>
                            </li>
                            <li className="hover:scale-120">
                                <Link href="/blog" className="text-body text-xl dark:text-white hover:scale-120">
                                    Blog y novedades
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <hr className="border-accent-green border-1" />

            {/* Menú móvil */}
            {isMobileMenuOpen && (
                <div
                    ref={mobileMenuRef}
                    className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 mobile-menu-transition show"
                >
                    <div className="flex flex-col p-4 space-y-4">
                        <form onSubmit={handleSearchSubmit} className="w-full">
                            <label htmlFor="search-mobile" className="sr-only">Search</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                                    </svg>
                                </div>
                                <input
                                    type="search"
                                    id="search-mobile"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="block w-full p-4 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="Buscar productos..."
                                />
                            </div>
                        </form>
                        <Link href="/products" onClick={toggleMobileMenu}  className="block px-4 py-2 text-lg text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">Productos</Link>
                        <Link href="/partners" onClick={toggleMobileMenu}  className="block px-4 py-2 text-lg text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">Marcas Aliadas</Link>
                        <Link href="/blog" onClick={toggleMobileMenu}  className="block px-4 py-2 text-lg text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">Blog y novedades</Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;
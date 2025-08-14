// src/globalComponents/LogIn.jsx
"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "src/providers/AuthProvider";

export default function LogInModal({ isLogInOpen, onLogInClose, openSignUp }) {
    const { login } = useAuth();

    const modalRef = useRef(null);
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [generalError, setGeneralError] = useState('');

    useEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onLogInClose();
            }
        }

        if (isLogInOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isLogInOpen, onLogInClose]);

    function openSignUpModal() {
        onLogInClose();
        openSignUp();
    }

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setEmailError('');
        setPasswordError('');
        setGeneralError('');

        let isValid = true;

        // Email: formato estricto
        if (!email) {
            setEmailError('El correo electrónico es obligatorio.');
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError('El correo electrónico no es válido.');
            isValid = false;
        }

        // Contraseña: no vacía
        if (!password) {
            setPasswordError('La contraseña es obligatoria.');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        const success = await login(email, password);

        if (success) {
            onLogInClose(); 
            setEmail('');
            setPassword('');
        } else {
            setGeneralError('Credenciales inválidas. Por favor, inténtalo de nuevo.');
        }
    };

    if (!isLogInOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-[rgba(0,0,0,0.5)]">
            <div ref={modalRef} className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700 mt-4 lg:w-1/3 mr-4 sm:w-full">
                <div className="flex items-center justify-center p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Inicio de Sesión
                    </h3>
                </div>
                <div className="p-4 md:p-5">
                    <form className="space-y-4" onSubmit={handleLoginSubmit}>
                        <div>
                            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Correo electrónico</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className={`bg-gray-50 border ${emailError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                                required
                            />
                            {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
                        </div>
                        {/* Campo Contraseña */}
                        <div>
                            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Contraseña</label>
                            <input
                                type="password"
                                name="password"
                                id="password"
                                className={`bg-gray-50 border ${passwordError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                                required
                            />
                            {passwordError && <p className="mt-1 text-sm text-red-500">{passwordError}</p>}
                        </div>

                        <div className="flex justify-end">
                            <a href="#" className="text-sm text-black hover:underline dark:text-white">¿Olvidaste tu contraseña?</a>
                        </div>

                        {generalError && <p className="mt-2 text-center text-sm text-red-600">{generalError}</p>}

                        <div className="flex justify-center w-full">
                           <button type="submit" className="w-full text-white bg-accent-green hover:scale-110 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Ingresar</button>
                        </div>
                        <div className="text-sm font-medium text-gray-500 dark:text-gray-300">
                            ¿No tienes una cuenta? <a onClick={openSignUpModal} className="text-black hover:underline dark:text-white cursor-pointer">¡Regístrate!</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
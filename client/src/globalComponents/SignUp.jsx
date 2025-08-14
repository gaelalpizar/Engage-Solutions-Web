// src/globalComponents/SignUp.jsx
'use client';
import React, { useEffect, useRef, useState } from "react";

export default function SignUp({ isOpen, onClose }) {
    const modalRef = useRef(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);

    // Campos correctos para el registro
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [promoAccepted, setPromoAccepted] = useState(false);
    // Nuevos campos
    const [location, setLocation] = useState('');
    const [aboutMe, setAboutMe] = useState('');
    const [profileImg, setProfileImg] = useState(null);

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [termsError, setTermsError] = useState('');
    const [generalError, setGeneralError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Errores para los nuevos campos
    const [firstNameError, setFirstNameError] = useState('');
    const [lastNameError, setLastNameError] = useState('');
    const [dateOfBirthError, setDateOfBirthError] = useState('');
    const [locationError, setLocationError] = useState('');
    const [aboutMeError, setAboutMeError] = useState('');
    const [profileImgError, setProfileImgError] = useState('');

    // Estado para la fecha máxima (hoy)
    const [maxDate, setMaxDate] = useState('');

    useEffect(() => {
        function handleClickOutside(event) {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onClose();
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            // Configurar la fecha máxima al abrir el modal
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0'); // Meses son 0-11
            const day = String(today.getDate()).padStart(2, '0');
            setMaxDate(`${year}-${month}-${day}`);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        };

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reiniciar todos los mensajes de error
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');
        setTermsError('');
        setGeneralError('');
        setSuccessMessage('');
        setFirstNameError('');
        setLastNameError('');
        setDateOfBirthError('');
        setLocationError('');
        setAboutMeError('');
        setProfileImgError('');

        let isValid = true;

        // Nombre: solo letras y espacios, 2-50 caracteres
        if (!firstName) {
            setFirstNameError('El nombre es obligatorio.');
            isValid = false;
        } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/.test(firstName)) {
            setFirstNameError('El nombre solo puede contener letras y espacios (2-50 caracteres).');
            isValid = false;
        }

        // Apellido: solo letras y espacios, 2-50 caracteres
        if (!lastName) {
            setLastNameError('El apellido es obligatorio.');
            isValid = false;
        } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/.test(lastName)) {
            setLastNameError('El apellido solo puede contener letras y espacios (2-50 caracteres).');
            isValid = false;
        }

        // Fecha de nacimiento: no futura
        if (!dateOfBirth) {
            setDateOfBirthError('La fecha de nacimiento es obligatoria.');
            isValid = false;
        } else {
            const selectedDate = new Date(dateOfBirth);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            selectedDate.setHours(0, 0, 0, 0);
            if (selectedDate > today) {
                setDateOfBirthError('La fecha de nacimiento no puede ser en el futuro.');
                isValid = false;
            }
        }

        // Email: formato estricto
        if (!email) {
            setEmailError('El correo electrónico es obligatorio.');
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError('El correo electrónico no es válido.');
            isValid = false;
        }

        // Contraseña: mínimo 8 caracteres, mayúscula, minúscula, número y símbolo
        if (!password) {
            setPasswordError('La contraseña es obligatoria.');
            isValid = false;
        } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password)) {
            setPasswordError('La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.');
            isValid = false;
        }

        // Confirmación de contraseña
        if (!confirmPassword) {
            setConfirmPasswordError('La confirmación de contraseña es obligatoria.');
            isValid = false;
        } else if (password !== confirmPassword) {
            setConfirmPasswordError('Las contraseñas no coinciden.');
            isValid = false;
        }

        // Términos y condiciones
        if (!termsAccepted) {
            setTermsError('Debes aceptar los términos y condiciones.');
            isValid = false;
        }

        // Validación de location
        if (!location) {
            setLocationError('La ubicación es obligatoria.');
            isValid = false;
        }
        // Validación de aboutMe
        if (!aboutMe) {
            setAboutMeError('La descripción es obligatoria.');
            isValid = false;
        } else if (aboutMe.length > 300) {
            setAboutMeError('La descripción no puede superar los 300 caracteres.');
            isValid = false;
        }
        // Validación de imagen de perfil
        if (!profileImg) {
            setProfileImgError('La imagen de perfil es obligatoria.');
            isValid = false;
        }
        // } else {
        //     const urlPattern = /^https:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)$/i;
        //     if (!urlPattern.test(profileImg)) {
        //         setProfileImgError('La imagen debe ser una URL válida de imagen.');
        //         isValid = false;
        //     }
        // }

        if (!isValid) {
            return;
        }

        try {
            // Send as JSON, not FormData
            const payload = {
                email,
                password,
                firstName,
                lastName,
                dateOfBirth,
                location,
                aboutMe,
                profileImg
            };

            const response = await fetch('https://localhost:8000/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccessMessage(data.message || 'Registro exitoso. ¡Ahora puedes iniciar sesión!');
                // Limpiar campos después de un registro exitoso
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setTermsAccepted(false);
                setFirstName('');
                setLastName('');
                setDateOfBirth('');
                setPromoAccepted(false);
                setLocation('');
                setAboutMe('');
                setProfileImg('');
            } else {
                setGeneralError(data.message || 'Error al registrar el usuario.');
            }
        } catch (err) {
            console.error('Error al enviar la solicitud de registro:', err);
            setGeneralError('No se pudo conectar con el servidor. Intenta de nuevo más tarde.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(0,0,0,0.5)]">
            <div ref={modalRef} className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700 mt-4 w-1/2 mr-4 max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-center p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Registro de Usuario
                    </h3>
                </div>
                <div className="p-4 md:p-5 overflow-y-auto flex-1">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {/* Fila 1: Nombre y Apellido */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="firstName" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Nombre</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    id="firstName"
                                    className={`bg-gray-50 border ${firstNameError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={firstName}
                                    onChange={(e) => { setFirstName(e.target.value); setFirstNameError(''); }}
                                    required
                                />
                                {firstNameError && <p className="mt-1 text-sm text-red-500">{firstNameError}</p>}
                            </div>
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="lastName" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Apellido(s)</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    id="lastName"
                                    className={`bg-gray-50 border ${lastNameError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={lastName}
                                    onChange={(e) => { setLastName(e.target.value); setLastNameError(''); }}
                                    required
                                />
                                {lastNameError && <p className="mt-1 text-sm text-red-500">{lastNameError}</p>}
                            </div>
                        </div>

                        {/* Fila 2: Fecha de Nacimiento y Correo electrónico */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="dateOfBirth" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Fecha de Nacimiento</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    id="dateOfBirth"
                                    className={`bg-gray-50 border ${dateOfBirthError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={dateOfBirth}
                                    onChange={(e) => { setDateOfBirth(e.target.value); setDateOfBirthError(''); }}
                                    max={maxDate} // <-- Aquí se añade la restricción de fecha máxima
                                    required
                                />
                                {dateOfBirthError && <p className="mt-1 text-sm text-red-500">{dateOfBirthError}</p>}
                            </div>
                            <div className="flex flex-col justify-left p-2">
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
                        </div>

                        {/* Fila 3: Contraseña y Confirmación de Contraseña */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-left p-2">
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
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="password-confirmation" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirmación de Contraseña</label>
                                <input
                                    type="password"
                                    name="password-confirmation"
                                    id="password-confirmation"
                                    className={`bg-gray-50 border ${confirmPasswordError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={confirmPassword}
                                    onChange={(e) => { setConfirmPassword(e.target.value); setConfirmPasswordError(''); }}
                                    required
                                />
                                {confirmPasswordError && <p className="mt-1 text-sm text-red-500">{confirmPasswordError}</p>}
                            </div>
                        </div>

                        {/* Fila 3.5: Location y About Me */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Ubicación</label>
                                <input
                                    type="text"
                                    name="location"
                                    id="location"
                                    className={`bg-gray-50 border ${locationError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={location}
                                    onChange={(e) => { setLocation(e.target.value); setLocationError(''); }}
                                    required
                                />
                                {locationError && <p className="mt-1 text-sm text-red-500">{locationError}</p>}
                            </div>
                            <div className="flex flex-col justify-left p-2">
                                <label htmlFor="aboutMe" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Sobre mí</label>
                                <textarea
                                    name="aboutMe"
                                    id="aboutMe"
                                    className={`bg-gray-50 border ${aboutMeError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                    value={aboutMe}
                                    onChange={(e) => { setAboutMe(e.target.value); setAboutMeError(''); }}
                                    maxLength={300}
                                    required
                                />
                                {aboutMeError && <p className="mt-1 text-sm text-red-500">{aboutMeError}</p>}
                            </div>
                        </div>

                        {/* Fila 3.6: Imagen de perfil */}
                        <div className="flex flex-col justify-left p-2 m-2">
                            <label htmlFor="profileImg" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Imagen de perfil (URL)</label>
                            <input
                                type="url"
                                name="profileImg"
                                id="profileImg"
                                placeholder="https://example.com/your-image.jpg"
                                className={`bg-gray-50 border ${profileImgError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white`}
                                value={profileImg || ''}
                                onChange={(e) => {
                                    setProfileImg(e.target.value);
                                    setProfileImgError('');
                                }}
                                required
                            />
                            {profileImgError && <p className="mt-1 text-sm text-red-500">{profileImgError}</p>}
                        </div>

                        {/* Fila 4: Checkbox Términos y Condiciones y Checkbox Información Promocional */}
                        <div className="grid grid-cols-2 gap-4 m-2 p-4">
                            {/* Terminos y Condiciones */}
                            <div className="flex items-center h-5 justify-left p-2">
                                <input
                                    id="terms-checkbox"
                                    type="checkbox"
                                    checked={termsAccepted}
                                    onChange={(e) => { setTermsAccepted(e.target.checked); setTermsError(''); }}
                                    className={`w-4 h-4 border ${termsError ? 'border-red-500' : 'border-gray-300'} rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800`}
                                    required
                                />
                                <label htmlFor="terms-checkbox" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">He leído y acepto los <a href="#" className="text-blue-600 hover:underline">términos y condiciones</a></label>
                            </div>
                            {/* El mensaje de error de términos lo colocamos fuera de la rejilla o en su propia celda si queremos que ocupe todo el ancho */}
                            {termsError && <p className="mt-1 ml-2 text-sm text-red-500 col-span-2">{termsError}</p>}

                            {/* Información Promocional */}
                            <div className="flex items-center h-5 justify-left p-2">
                                <input
                                    id="promo-checkbox"
                                    type="checkbox"
                                    checked={promoAccepted}
                                    onChange={(e) => setPromoAccepted(e.target.checked)}
                                    className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
                                />
                                <label htmlFor="promo-checkbox" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Deseo recibir información promocional</label>
                            </div>
                             {/* No hay error específico para este checkbox, por lo que no hay p de error aquí */}
                        </div>


                        {generalError && <p className="mt-2 text-center text-sm text-red-600">{generalError}</p>}
                        {successMessage && <p className="mt-2 text-center text-sm text-green-600">{successMessage}</p>}

                        <div className="flex justify-center w-full p-4">
                           <button type="submit" className="w-full text-white bg-accent-green hover:scale-110 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 sm:w-full">Registrarse</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
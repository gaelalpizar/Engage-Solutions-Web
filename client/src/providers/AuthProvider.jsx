// src/providers/AuthProvider.jsx
"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importa jwt-decode

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('userToken');
        const storedUserData = localStorage.getItem('userData');
        
        if (storedToken) {
            try {
                setToken(storedToken);
                if (storedUserData) {
                    setUser(JSON.parse(storedUserData));
                } else {
                    // Si el token existe pero los datos del usuario no, intenta decodificar el ID del token
                    const decodedToken = jwtDecode(storedToken);
                    const userIdFromToken = decodedToken.sub; // 'sub' es el user_id de MongoDB
                    // Podrías hacer una petición a /users/{userId} aquí si necesitas más datos del usuario
                    // Por ahora, solo usaremos el ID del token
                    setUser({ id: userIdFromToken, email: decodedToken.email || '' }); // Asumiendo que el email también podría estar en el token o lo dejaremos vacío si no está
                }
            } catch (e) {
                console.error("Error loading stored token or user data:", e);
                localStorage.removeItem('userToken');
                localStorage.removeItem('userData');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
 const response = await fetch('https://localhost:8000/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({
    username: email,
    password: password,
  }),
});

            const data = await response.json();

            if (response.ok) {
                const receivedToken = data.session_token; // <-- ADAPTADO: Ahora espera "session_token"
                
                // Decodificar el token para obtener el user_id
                const decodedToken = jwtDecode(receivedToken);
                const userIdFromToken = decodedToken.sub; // Asumiendo que el user_id de MongoDB está en 'sub'
                
                // Crear el objeto user con el ID extraído y el email recibido
                const receivedUser = { id: userIdFromToken, email: data.user_email }; // <-- ADAPTADO: Usa user_id de token

                setToken(receivedToken);
                setUser(receivedUser);

                localStorage.setItem('userToken', receivedToken);
                localStorage.setItem('userData', JSON.stringify(receivedUser));

                return true;
            } else {
                setToken(null);
                setUser(null);
                localStorage.removeItem('userToken');
                localStorage.removeItem('userData');
                return false;
            }
        } catch (error) {
            console.error("Login error:", error);
            setToken(null);
            setUser(null);
            localStorage.removeItem('userToken');
            localStorage.removeItem('userData');
            return false;
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('userToken');
        localStorage.removeItem('userData');
    };

    const authContextValue = {
        user,
        token,
        login,
        logout,
        loading,
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {loading ? <div>Cargando autenticación...</div> : children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
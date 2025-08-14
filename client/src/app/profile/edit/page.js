'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from 'src/providers/AuthProvider';
import { useRouter } from 'next/navigation';

export default function EditProfilePage() {
  const { user, token } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    location: '',
    profileImg: '',
    aboutMe: '',
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
        router.push('/');
        return;
    }
    const fetchUserData = async () => {
      const res = await fetch(`https://localhost:8000/users/${user.email}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          location: data.location || '',
          profileImg: data.profileImg || '',
          aboutMe: data.aboutMe || '',
        });
        setLoading(false);
      } else {
        alert("Error al cargar los datos del usuario");
        router.push('/profile');
      }
    };

    fetchUserData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`https://localhost:8000/users/${user.email}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push('/profile');
    } else {
      alert('Error al actualizar el perfil');
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Editar Perfil</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Apellido</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Ubicación</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">URL de Imagen de Perfil</label>
          <input
            type="text"
            name="profileImg"
            value={formData.profileImg}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Acerca de mí</label>
          <textarea
            name="aboutMe"
            rows={4}
            value={formData.aboutMe}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          ></textarea>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={() => router.push('/profile')}
            className="w-full bg-transparent hover:bg-accent-green text-accent-green hover:text-white font-bold text-lg rounded-lg border border-accent-green px-5 py-2.5 text-center transition-colors duration-300"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="w-full bg-accent-green hover:scale-105 text-white font-bold text-lg rounded-lg px-5 py-2.5 text-center"
          >
            Guardar cambios
          </button>
        </div>
      </form>
    </div>
  );
}
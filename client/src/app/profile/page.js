// src/app/profile/page.js
'use client';

import React from 'react';
import ProfileHeader from './ProfileHeader';
import AboutMe from './AboutMe';
import AccountSettings from './AccountSettings';
import { useAuth } from 'src/providers/AuthProvider';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProfilePage() {
  const [userData, setUserData] = useState(null);
  const { user, token, logout } = useAuth()
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    // const token = user.sessionToken;
    const fetchUser = async () => {
      const dataResponse = await fetch(`https://localhost:8000/users/${user.email}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (dataResponse.ok) {
        const data = await dataResponse.json();
        // If the backend returns a profile_img_url, use it directly
        setUserData(data);
      } else if (dataResponse.status === 401) {
        logout(); // Usa el logout real del AuthProvider
        router.push('/login');
      }
    };
    fetchUser();
  }, [user, token, logout, router]);

  if (!userData) return <p>Loading...</p>;

  return (
    <div>
      <div className="py-8 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 justify-center">
        <h2 className="text-2xl font-bold mb-4 text-center">Mi perfil</h2>
        <ProfileHeader
          name={userData.firstName + ' ' + userData.lastName}
          location={userData.location}
          profileImage={userData.profileImg}
        />
        <AboutMe text={userData.aboutMe} />

        <div className="m-8 flex justify-between">
          <Link
            href="/profile/edit"
          >
            <button
              type="button"
              className="bg-accent-green outline-accent-green outline-2 hover:scale-105 text-white font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300"
            >
              Editar perfil
            </button>
          </Link>
          <Link
            href="/profile/purchases"
          >
            <button
              type="button"
              className="bg-accent-green outline-accent-green outline-2 hover:scale-105 text-white font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300"
            >
              Mis compras
            </button>
          </Link>
          <button
            onClick={logout}
            className="bg-transparent outline-accent-green outline-2 hover:scale-105 text-accent-green font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300"
          >
            Cerrar Sesión
          </button>
        </div>
        {/* <AccountSettings options={userData.accountOptions} /> */}
      </div>
    </div>
  );
}
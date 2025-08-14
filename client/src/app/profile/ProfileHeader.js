// src/app/profile/ProfileHeader.js
'use client';

import React from 'react';


function ProfileHeader({ name, location, profileImage }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center">
        <div className="relative w-20 h-20 rounded-full overflow-hidden mr-4">
          <img
            src={profileImage}
            alt={`Foto de perfil de ${name}`}
            className="object-cover w-full h-full"
          />
        </div>
        <div>
          <h1 className="text-xl text-black">{name}</h1>
          <p className="text-sm text-gray-500">{location}</p>
        </div>
      </div>

      {/* ✅ Botón para editar perfil */}

    </div>
  );
}

export default ProfileHeader;
// src/app/profile/AboutMe.js
import React from 'react';

function AboutMe({ text }) {
  return (
    <div className="mb-8 ">
      <h2 className="text-lg font-semibold text-gray mb-2">Acerca de mí</h2>
      <div className="text-body dark:text-gray-300 w-full h-wrap outline-gray-500 outline-1 rounded-lg p-4">{text}</div>
    </div>
  );
}

export default AboutMe;
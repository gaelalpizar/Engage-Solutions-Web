// src/app/api/login/route.js
import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import bcrypt from 'bcryptjs';

const usersFilePath = process.cwd() + '/backend/data/users.json'; 

export async function POST(request) {
  try {
    const { email, password } = await request.json();


    let users = [];
    try {
      const data = await readFile(usersFilePath, 'utf8');
      users = JSON.parse(data);
    } catch (readError) {
      if (readError.code === 'ENOENT') {
        return NextResponse.json({ message: 'Usuario o contraseña incorrectos.' }, { status: 401 });
      }
      return NextResponse.json({ message: 'Error interno del servidor.' }, { status: 500 });
    }

    const user = users.find(u => u.email === email);

    if (!user) {
      return NextResponse.json({ message: 'Usuario o contraseña incorrectos.' }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password); 

    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Usuario o contraseña incorrectos.' }, { status: 401 });
    }

    return NextResponse.json({ message: 'Inicio de sesión exitoso', user: { email: user.email } }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error interno del servidor.' }, { status: 500 });
  }
}
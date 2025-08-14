// src/app/api/users/route.js
import { promises as fs } from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

const usersFilePath = path.join(process.cwd(), 'backend', 'data', 'users.json');

export async function GET() {
  try {
    const fileContents = await fs.readFile(usersFilePath, 'utf8');
    const users = JSON.parse(fileContents);
    // Asegurarse de no enviar las contraseñas hasheadas en la respuesta GET
    const usersWithoutPasswords = users.map(({ password, ...rest }) => rest);
    return NextResponse.json(usersWithoutPasswords);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // Si el archivo no existe, devolver un arreglo vacío en lugar de un error 500
      return NextResponse.json([]);
    }
    console.error('Error al leer el archivo de usuarios en GET /api/users:', error);
    return NextResponse.json({ message: 'Error interno del servidor.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // Desestructurar todos los campos enviados desde el frontend (SignUp.jsx)
    const {
      email,
      password,
      firstName,
      lastName,
      dateOfBirth,
      promoAccepted // Asumo que este campo también se debe guardar
    } = await request.json();

    // Validaciones básicas de campos requeridos en el backend
    // Ahora validamos todos los campos que son obligatorios en el formulario
    if (!email || !password || !firstName || !lastName || !dateOfBirth) {
      return NextResponse.json({ message: 'Todos los campos requeridos deben ser completados.' }, { status: 400 });
    }

    let users = [];
    try {
      const fileContents = await fs.readFile(usersFilePath, 'utf8');
      users = JSON.parse(fileContents);
    } catch (readError) {
      if (readError.code !== 'ENOENT') {
        console.error('Error al leer el archivo de usuarios (POST /api/users):', readError);
        return NextResponse.json({ message: 'Error al procesar la solicitud.' }, { status: 500 });
      }
      // Si el archivo no existe, `users` se mantendrá como un arreglo vacío.
    }

    const userExists = users.some(user => user.email === email);
    if (userExists) {
      return NextResponse.json({ message: 'El usuario con este correo electrónico ya existe.' }, { status: 409 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    // Asignar un ID único. Esto es solo para propósitos de ejemplo con JSON plano.
    const newUserId = users.length > 0 ? Math.max(...users.map(u => u.id || 0)) + 1 : 1;

    // Crear el nuevo objeto de usuario con todos los campos
    const newUser = {
      id: newUserId,
      firstName,
      lastName,
      dateOfBirth,
      email,
      password: hashedPassword, // Siempre almacenar la contraseña hasheada
      promoAccepted: promoAccepted, // Guardar el estado del checkbox promocional
      registeredAt: new Date().toISOString(), // Opcional: añadir fecha de registro
    };

    users.push(newUser);

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

    // Excluir la contraseña del objeto de respuesta para el frontend
    const { password: _, ...userResponse } = newUser;
    return NextResponse.json({ message: 'Usuario registrado exitosamente.', user: userResponse }, { status: 201 });

  } catch (error) {
    console.error('Error general en la API de registro (/api/users):', error);
    return NextResponse.json({ message: 'Error interno del servidor al registrar el usuario.' }, { status: 500 });
  }
}
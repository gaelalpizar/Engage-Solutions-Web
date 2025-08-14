// filepath: c:\Users\gaela\Desktop\ProyectoAplicacionesWeb\engage-solutions-web-page\colibri-artesano\src\app\api\favorites\get\route.js
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const favoritesFilePath = path.join(process.cwd(), 'backend', 'data', 'favorites.json');

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userEmail = searchParams.get('userEmail')

    if (!userEmail) {
      return NextResponse.json({ message: 'User email is required' }, { status: 400 });
    }

    let favoritesData = {};
    try {
      const fileContents = await fs.readFile(favoritesFilePath, 'utf8');
      favoritesData = JSON.parse(fileContents);
    } catch (error) {
      favoritesData = {};
    }

    const userFavorites = favoritesData[userEmail] || [];

    return NextResponse.json({ favorites: userFavorites }, { status: 200 });

  } catch (error) {
    console.error('Error getting favorites:', error);
    return NextResponse.json({ message: 'Error getting favorites' }, { status: 500 });
  }
}
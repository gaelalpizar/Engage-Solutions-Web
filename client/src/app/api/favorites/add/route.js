import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const favoritesFilePath = path.join(process.cwd(), 'backend', 'data', 'favorites.json');

export async function POST(request) {
  try {
    const { productId, userEmail } = await request.json();

    if (!productId || !userEmail) {
      return NextResponse.json({ message: 'Product ID and user email are required' }, { status: 400 });
    }

    let favoritesData = {};
    try {
      const fileContents = await fs.readFile(favoritesFilePath, 'utf8');
      favoritesData = JSON.parse(fileContents);
    } catch (error) {
      favoritesData = {};
    }

    if (!favoritesData[userEmail]) {
      favoritesData[userEmail] = [];
    }

    if (!favoritesData[userEmail].includes(productId)) {
      favoritesData[userEmail].push(productId);
    }

    await fs.writeFile(favoritesFilePath, JSON.stringify(favoritesData, null, 2));

    return NextResponse.json({ message: 'Product added to favorites', favorites: favoritesData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error adding product to favorites:', error);
    return NextResponse.json({ message: 'Error adding product to favorites' }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const cartFilePath = path.join(process.cwd(), 'backend', 'data', 'cart.json');

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get('userEmail');

    if (!userEmail) {
      return NextResponse.json({ message: 'User email is required' }, { status: 400 });
    }

    let cartData = {};
    try {
      const fileContents = await fs.readFile(cartFilePath, 'utf8');
      cartData = JSON.parse(fileContents);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error('Error reading cart file:', error);
        return NextResponse.json({ message: 'Error reading cart data' }, { status: 500 });
      }
      // If the file doesn't exist, return an empty cart
      return NextResponse.json({ cart: [] }, { status: 200 });
    }

    if (!cartData[userEmail]) {
      return NextResponse.json({ cart: [] }, { status: 200 });
    }

    return NextResponse.json({ cart: cartData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error getting cart:', error);
    return NextResponse.json({ message: 'Error getting cart' }, { status: 500 });
  }
}
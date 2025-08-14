// filepath: src/app/api/cart/remove/route.js
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const cartFilePath = path.join(process.cwd(), 'backend', 'data', 'cart.json');

export async function POST(request) {
  try {
    const { productId, userEmail } = await request.json();

    if (!productId || !userEmail) {
      return NextResponse.json({ message: 'Product ID and user email are required' }, { status: 400 });
    }

    let cartData = {};
    try {
      const fileContents = await fs.readFile(cartFilePath, 'utf8');
      cartData = JSON.parse(fileContents);
    } catch (error) {
      console.error('Error reading cart file:', error);
      return NextResponse.json({ message: 'Error reading cart data' }, { status: 500 });
    }

    if (!cartData[userEmail]) {
      return NextResponse.json({ message: 'Cart not found for this user' }, { status: 404 });
    }

    // Remove ALL items with the matching productId
    cartData[userEmail] = cartData[userEmail].filter(item => item.productId !== productId);

    await fs.writeFile(cartFilePath, JSON.stringify(cartData, null, 2));

    return NextResponse.json({ message: 'Product removed from cart', cart: cartData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error removing product from cart:', error);
    return NextResponse.json({ message: 'Error removing product from cart' }, { status: 500 });
  }
}
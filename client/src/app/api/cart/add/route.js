import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const cartFilePath = path.join(process.cwd(), 'backend', 'data', 'cart.json');

export async function POST(request) {
  try {
    const { productId, userEmail, quantity = 1 } = await request.json();

    if (!productId || !userEmail) {
      return NextResponse.json({ message: 'Product ID and user email are required' }, { status: 400 });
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
      // If the file doesn't exist, it's okay. We'll create it.
    }

    if (!cartData[userEmail]) {
      cartData[userEmail] = [];
    }

    const existingProductIndex = cartData[userEmail].findIndex(item => item.productId === productId);

    if (existingProductIndex > -1) {
      cartData[userEmail][existingProductIndex].quantity += quantity;
    } else {
      cartData[userEmail].push({ productId: productId, quantity: quantity });
    }

    await fs.writeFile(cartFilePath, JSON.stringify(cartData, null, 2));

    return NextResponse.json({ message: 'Product added to cart', cart: cartData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error adding product to cart:', error);
    return NextResponse.json({ message: 'Error adding product to cart' }, { status: 500 });
  }
}
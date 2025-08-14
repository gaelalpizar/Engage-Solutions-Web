import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const cartFilePath = path.join(process.cwd(), 'backend', 'data', 'cart.json');

export async function POST(request) {
  try {
    const { productId, userEmail, quantity } = await request.json();

    if (!productId || !userEmail || !quantity) {
      return NextResponse.json({ message: 'Product ID, user email, and quantity are required' }, { status: 400 });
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

    const existingProductIndex = cartData[userEmail].findIndex(item => item.productId === productId);

    if (existingProductIndex === -1) {
      return NextResponse.json({ message: 'Product not found in cart' }, { status: 404 });
    }

    cartData[userEmail][existingProductIndex].quantity = quantity;

    await fs.writeFile(cartFilePath, JSON.stringify(cartData, null, 2));

    return NextResponse.json({ message: 'Cart updated', cart: cartData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error updating cart:', error);
    return NextResponse.json({ message: 'Error updating cart' }, { status: 500 });
  }
}
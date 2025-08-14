import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const cartFilePath = path.join(process.cwd(), 'backend', 'data', 'cart.json');

export async function POST(request) {
  try {
    const { userEmail } = await request.json();

    if (!userEmail) {
      return NextResponse.json({ message: 'User email is required' }, { status: 400 });
    }

    let cartData = {};
    try {
      const fileContents = await fs.readFile(cartFilePath, 'utf8');
      cartData = JSON.parse(fileContents);
    } catch (error) {
      console.error('Error reading cart file:', error);
      return NextResponse.json({ message: 'Error reading cart data' }, { status: 500 });
    }

    // Clear the cart for the specific user by setting their cart to an empty array
    cartData[userEmail] = [];

    await fs.writeFile(cartFilePath, JSON.stringify(cartData, null, 2));

    return NextResponse.json({ message: 'Cart cleared successfully', cart: cartData[userEmail] }, { status: 200 });

  } catch (error) {
    console.error('Error clearing cart:', error);
    return NextResponse.json({ message: 'Error clearing cart' }, { status: 500 });
  }
}
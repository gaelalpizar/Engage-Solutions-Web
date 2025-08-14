import { NextResponse } from 'next/server';
import https from 'https';

const agent = new https.Agent({
  rejectUnauthorized: false,
});

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const apiRes = await fetch(`https://localhost:8000/inventory/${id}`, { agent });
    if (!apiRes.ok) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }
    const product = await apiRes.json();
    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product details:', error);
    return NextResponse.json({ message: 'Error fetching product details' }, { status: 500 });
  }
}
import { NextResponse } from 'next/server';
import https from 'https';

const agent = new https.Agent({ rejectUnauthorized: false });

export async function GET() {
  try {
    const apiRes = await fetch('https://localhost:8000/inventory', { agent });
    if (!apiRes.ok) {
      const errorText = await apiRes.text();
      console.error('Backend error:', apiRes.status, errorText);
      return NextResponse.json({ message: 'Error fetching products', backendError: errorText }, { status: apiRes.status });
    }
    const products = await apiRes.json();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ message: 'Error fetching products', error: error.message }, { status: 500 });
  }
}
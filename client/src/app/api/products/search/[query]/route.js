import { NextResponse } from 'next/server';
import https from 'https';

// Create an agent that disables certificate verification. Use only for development.
const agent = new https.Agent({ rejectUnauthorized: false });

export async function GET(request, { params }) {
  const { query } = params;

  try {
    // Pass the agent to the fetch call to bypass the self-signed certificate error
    const response = await fetch(`https://localhost:8000/inventory/search/${encodeURIComponent(query)}`, { agent });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend search error:', response.status, errorText);
      return NextResponse.json(
        { message: 'Error searching products', backendError: errorText },
        { status: response.status }
      );
    }

    const products = await response.json();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching from backend:', error);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
  }
}

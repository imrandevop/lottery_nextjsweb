import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

export async function GET(request, { params }) {
  try {
    // Await params in Next.js 15
    const { id } = await params;
    
    if (!id) {
      return NextResponse.json(
        { error: 'Lottery ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${API_BASE_URL}/results/get-by-unique-id/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ unique_id: id }),
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch lottery result: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.status !== 'success' || !data.result) {
      throw new Error('Invalid response format');
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching lottery result:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch lottery result',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
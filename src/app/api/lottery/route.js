import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/results/results/`, {
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch lottery list: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.status !== 'success' || !data.results) {
      throw new Error('Invalid response format');
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching lottery list:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch lottery list',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
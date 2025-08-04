// Client-side API functions for Next.js
const API_BASE_URL = '/api'; // Use Next.js API routes

export const fetchLotteryList = async () => {
  const response = await fetch(`${API_BASE_URL}/lottery`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch lottery list');
  }

  const data = await response.json();
  
  if (!data.results) {
    throw new Error('Invalid response format');
  }

  return data;
};

export const fetchLotteryResult = async (uniqueId) => {
  const response = await fetch(`${API_BASE_URL}/lottery/${uniqueId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch lottery result');
  }

  const data = await response.json();
  
  if (!data.result) {
    throw new Error('Invalid response format');
  }

  return data;
};

// Server-side functions for SSR (used in page components)
export const fetchLotteryListSSR = async () => {
  const API_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';
  
  const response = await fetch(`${API_URL}/results/results/`, {
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch lottery list');
  }

  const data = await response.json();
  
  if (data.status !== 'success' || !data.results) {
    throw new Error('Invalid response format');
  }

  return data;
};

export const fetchLotteryResultSSR = async (uniqueId) => {
  const API_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';
  
  const response = await fetch(`${API_URL}/results/get-by-unique-id/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ unique_id: uniqueId }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch lottery result');
  }

  const data = await response.json();
  
  if (data.status !== 'success' || !data.result) {
    throw new Error('Invalid response format');
  }

  return data;
};
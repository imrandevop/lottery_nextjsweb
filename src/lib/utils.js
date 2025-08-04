'use client';

import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for combining classes
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Responsive hook for client-side usage
export function useResponsive() {
  if (typeof window === 'undefined') {
    return { isMobile: false }; // Default for SSR
  }
  
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { isMobile };
}

// Format currency for Indian format
export function formatCurrency(amount) {
  if (!amount) return '0';
  const numStr = amount.toString();

  // For Indian currency formatting (lakhs/crores)
  if (numStr.length > 5) {
    const num = parseInt(numStr);
    if (num >= 10000000) {
      // 1 crore
      const crores = Math.floor(num / 10000000);
      const remainder = num % 10000000;
      if (remainder === 0) {
        return `${crores},00,00,000`;
      } else {
        const lakhs = Math.floor(remainder / 100000);
        return `${crores},${lakhs.toString().padStart(2, '0')},00,000`;
      }
    } else if (num >= 100000) {
      // 1 lakh
      const lakhs = Math.floor(num / 100000);
      const remainder = num % 100000;
      if (remainder === 0) {
        return `${lakhs},00,000`;
      } else {
        const thousands = Math.floor(remainder / 1000);
        return `${lakhs},${thousands.toString().padStart(2, '0')},000`;
      }
    }
  }

  // Default formatting with commas
  return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Sanitize text
export function sanitizeText(text) {
  if (!text) return '';
  return text.toString().replace(/\s+/g, ' ').trim();
}

// Get device type for SSR compatibility
export function getDeviceType(userAgent) {
  if (typeof window === 'undefined' && !userAgent) {
    return 'desktop'; // Default for SSR
  }
  
  const ua = userAgent || (typeof window !== 'undefined' ? navigator.userAgent : '');
  const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua);
  
  return isMobileDevice ? 'mobile' : 'desktop';
}
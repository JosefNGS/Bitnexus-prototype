// Utility Functions for BitNexus Prototype

import { ProductGrade } from '@/react-app/types';

// Format currency
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

// Format number with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

// Format percentage
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

// Format date
export function formatDate(date: string | Date, format: 'short' | 'long' | 'time' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  if (format === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  
  if (format === 'long') {
    return d.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }
  
  if (format === 'time') {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }
  
  return d.toLocaleDateString();
}

// Calculate conversion rate
export function calculateConversionRate(clicks: number, conversions: number): number {
  if (clicks === 0) return 0;
  return (conversions / clicks) * 100;
}

// Calculate EPC (Earnings Per Click)
export function calculateEPC(clicks: number, commission: number): number {
  if (clicks === 0) return 0;
  return commission / clicks;
}

// Get grade color
export function getGradeColor(grade: ProductGrade): string {
  const colors: Record<ProductGrade, string> = {
    'S': 'text-purple-400',
    'A+': 'text-green-400',
    'A': 'text-green-300',
    'A-': 'text-green-200',
    'B+': 'text-cyan-400',
    'B': 'text-cyan-300',
    'B-': 'text-cyan-200',
    'C+': 'text-yellow-400',
    'C': 'text-yellow-300',
    'C-': 'text-yellow-200',
    'D': 'text-orange-400',
    'F': 'text-red-400',
  };
  return colors[grade] || 'text-gray-400';
}

// Get grade background color
export function getGradeBgColor(grade: ProductGrade): string {
  const colors: Record<ProductGrade, string> = {
    'S': 'bg-purple-500/20 border-purple-500',
    'A+': 'bg-green-500/20 border-green-500',
    'A': 'bg-green-500/20 border-green-400',
    'A-': 'bg-green-500/20 border-green-300',
    'B+': 'bg-cyan-500/20 border-cyan-500',
    'B': 'bg-cyan-500/20 border-cyan-400',
    'B-': 'bg-cyan-500/20 border-cyan-300',
    'C+': 'bg-yellow-500/20 border-yellow-500',
    'C': 'bg-yellow-500/20 border-yellow-400',
    'C-': 'bg-yellow-500/20 border-yellow-300',
    'D': 'bg-orange-500/20 border-orange-500',
    'F': 'bg-red-500/20 border-red-500',
  };
  return colors[grade] || 'bg-gray-500/20 border-gray-500';
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

// Copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

// Generate short URL
export function generateShortUrl(linkId: string): string {
  const baseUrl = (import.meta.env?.VITE_APP_URL as string) || 'https://bitnexus.com';
  return `${baseUrl}/r/${linkId}`;
}

// Format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Get time ago
export function getTimeAgo(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(d, 'short');
}

// Sleep utility
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate random ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Check if mobile device
export function isMobile(): boolean {
  return window.innerWidth < 768;
}

// Check if desktop
export function isDesktop(): boolean {
  return window.innerWidth >= 1024;
}


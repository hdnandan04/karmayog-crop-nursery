import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function getStockStatus(quantity: number): {
  label: string
  color: 'green' | 'yellow' | 'red'
} {
  if (quantity > 50) return { label: 'In Stock', color: 'green' }
  if (quantity > 10) return { label: 'Low Stock', color: 'yellow' }
  if (quantity > 0) return { label: 'Critical Stock', color: 'red' }
  return { label: 'Out of Stock', color: 'red' }
}

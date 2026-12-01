import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
/** Merge conditional Tailwind classes consistently for shared components. */
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

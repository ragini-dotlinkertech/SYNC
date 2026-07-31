import { OrderStatus, PriorityLevel, ResultFlag } from '../types';

export function formatDate(dateString: string): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString: string): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return dateString;
  }
}

export function getStatusBadgeConfig(status: OrderStatus): { label: string; bgClass: string; textClass: string; borderClass: string } {
  switch (status) {
    case 'BOOKED':
      return { label: 'Booked', bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-700 dark:text-zinc-300', borderClass: 'border-zinc-200 dark:border-zinc-700' };
    case 'SAMPLE_COLLECTED':
      return { label: 'Sample Collected', bgClass: 'bg-blue-50 dark:bg-blue-950/40', textClass: 'text-blue-700 dark:text-blue-400', borderClass: 'border-blue-200 dark:border-blue-800' };
    case 'PROCESSING':
      return { label: 'Processing', bgClass: 'bg-amber-50 dark:bg-amber-950/40', textClass: 'text-amber-700 dark:text-amber-400', borderClass: 'border-amber-200 dark:border-amber-800' };
    case 'VALIDATION_PENDING':
      return { label: 'Validation Pending', bgClass: 'bg-purple-50 dark:bg-purple-950/40', textClass: 'text-purple-700 dark:text-purple-400', borderClass: 'border-purple-200 dark:border-purple-800' };
    case 'RESULT_READY':
      return { label: 'Result Ready', bgClass: 'bg-teal-50 dark:bg-teal-950/40', textClass: 'text-teal-700 dark:text-teal-400', borderClass: 'border-teal-200 dark:border-teal-800' };
    case 'COMPLETED':
      return { label: 'Completed', bgClass: 'bg-emerald-50 dark:bg-emerald-950/40', textClass: 'text-emerald-700 dark:text-emerald-400', borderClass: 'border-emerald-200 dark:border-emerald-800' };
    case 'CANCELLED':
      return { label: 'Cancelled', bgClass: 'bg-red-50 dark:bg-red-950/40', textClass: 'text-red-700 dark:text-red-400', borderClass: 'border-red-200 dark:border-red-800' };
    default:
      return { label: status, bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-700 dark:text-zinc-300', borderClass: 'border-zinc-200 dark:border-zinc-700' };
  }
}

export function getPriorityBadgeConfig(priority: PriorityLevel): { label: string; bgClass: string; textClass: string } {
  switch (priority) {
    case 'STAT':
      return { label: 'STAT', bgClass: 'bg-rose-100 dark:bg-rose-950/40', textClass: 'text-rose-700 dark:text-rose-400 font-bold' };
    case 'CRITICAL':
      return { label: 'Critical', bgClass: 'bg-red-100 dark:bg-red-950/40', textClass: 'text-red-700 dark:text-red-400 font-semibold' };
    case 'URGENT':
      return { label: 'Urgent', bgClass: 'bg-amber-100 dark:bg-amber-950/40', textClass: 'text-amber-800 dark:text-amber-300 font-medium' };
    case 'NORMAL':
    default:
      return { label: 'Normal', bgClass: 'bg-zinc-100 dark:bg-zinc-800', textClass: 'text-zinc-600 dark:text-zinc-400' };
  }
}

export function getResultFlagConfig(flag: ResultFlag): { label: string; bgClass: string; textClass: string } {
  switch (flag) {
    case 'CRITICAL_HIGH':
      return { label: 'CRITICAL HIGH', bgClass: 'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-400 font-bold', textClass: 'text-rose-800 dark:text-rose-400' };
    case 'CRITICAL_LOW':
      return { label: 'CRITICAL LOW', bgClass: 'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-400 font-bold', textClass: 'text-rose-800 dark:text-rose-400' };
    case 'HIGH':
      return { label: 'HIGH', bgClass: 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 font-medium', textClass: 'text-amber-800 dark:text-amber-400' };
    case 'LOW':
      return { label: 'LOW', bgClass: 'bg-sky-100 dark:bg-sky-950/40 text-sky-800 dark:text-sky-400 font-medium', textClass: 'text-sky-800 dark:text-sky-400' };
    case 'NORMAL':
    default:
      return { label: 'Normal', bgClass: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400', textClass: 'text-emerald-700 dark:text-emerald-400' };
  }
}

export function calculateResultFlag(val: number, min?: number, max?: number): ResultFlag {
  if (min === undefined || max === undefined) return 'NORMAL';
  const rangeWidth = max - min;
  const criticalHighThreshold = max + rangeWidth * 0.5;
  const criticalLowThreshold = Math.max(0, min - rangeWidth * 0.5);

  if (val > criticalHighThreshold) return 'CRITICAL_HIGH';
  if (val < criticalLowThreshold) return 'CRITICAL_LOW';
  if (val > max) return 'HIGH';
  if (val < min) return 'LOW';
  return 'NORMAL';
}

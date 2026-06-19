'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  current: number;
  total: number;
  perPage?: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Pagination({ current, total, perPage = 10, onPrev, onNext }: PaginationProps) {
  const start = (current - 1) * perPage + 1;
  const end = Math.min(current * perPage, total);
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span>{start} - {end} of {total}</span>
      <button
        onClick={onPrev}
        disabled={current === 1}
        className="p-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={14} />
      </button>
      <button
        onClick={onNext}
        disabled={current >= totalPages}
        className="p-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

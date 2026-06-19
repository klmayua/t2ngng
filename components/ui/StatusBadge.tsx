'use client';
import clsx from 'clsx';

type Status =
  | 'Active' | 'Inactive' | 'Deleted' | 'New'
  | 'Approved' | 'Declined by finance' | 'Declined by BLM' | 'Declined by control owner'
  | 'Pending with BLM' | 'Pending with Finance' | 'Pending with control owner'
  | 'GPS Validated' | 'Manually Validated' | 'To be validated' | 'Pending'
  | 'Expiring soon' | 'Expired' | 'Valid' | 'Verified' | 'Outstanding'
  | string;

const statusMap: Record<string, string> = {
  'Active': 'bg-green-600 text-white',
  'Verified': 'bg-green-600 text-white',
  'Approved': 'bg-green-600 text-white',
  'GPS Validated': 'bg-green-100 text-green-800',
  'Manually Validated': 'bg-blue-100 text-blue-800',
  'Valid': 'bg-green-100 text-green-800',
  'New': 'bg-blue-600 text-white',
  'Inactive': 'bg-red-600 text-white',
  'Deleted': 'bg-red-600 text-white',
  'Declined by finance': 'bg-red-600 text-white',
  'Declined by BLM': 'bg-red-600 text-white',
  'Declined by control owner': 'bg-red-600 text-white',
  'Expired': 'bg-red-600 text-white',
  'Expiring soon': 'bg-orange-500 text-white',
  'Pending with BLM': 'bg-yellow-500 text-white',
  'Pending with Finance': 'bg-yellow-500 text-white',
  'Pending with control owner': 'bg-yellow-500 text-white',
  'Pending': 'bg-yellow-500 text-white',
  'To be validated': 'bg-gray-200 text-gray-700',
  'Outstanding': 'bg-gray-200 text-gray-700',
};

export default function StatusBadge({ status }: { status: Status }) {
  const cls = statusMap[status] ?? 'bg-gray-200 text-gray-700';
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap', cls)}>
      {status}
    </span>
  );
}

'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { expiryRecords } from '@/lib/mock/audit';

const PER_PAGE = 10;

export default function ExpiryPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [country, setCountry] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = expiryRecords.filter((r) => {
    const q = search.toLowerCase();
    return (
      (!q || r.licensePlate.toLowerCase().includes(q) || r.carrier.toLowerCase().includes(q)) &&
      (status === 'All' || r.status === status) &&
      (country === 'All' || r.country === country)
    );
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <AppShell title="Asset Expiry">
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <SearchInput placeholder="Search assets" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          <FilterDropdown label="Status" value={status} options={['Expiring soon', 'Expired', 'Valid']} onChange={setStatus} />
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Ghana', 'Kenya', 'Tanzania', 'Zimbabwe']} onChange={setCountry} />
          <FilterDropdown label="Asset type" value="All" options={['Heavy duty', 'Medium duty']} onChange={() => {}} />
        </div>
        <Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Country</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Site</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Licence Plate</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Asset Type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Ownership</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Carrier</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Zone</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Expiry Date</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Days to Expiry</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={12} className="py-12 text-center text-gray-400 text-sm">No expiry records found</td></tr>
            )}
            {paged.map((r) => (
              <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-xs text-gray-500">{r.sn}.</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.country}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.site}</td>
                <td className="py-3 px-3 text-xs font-medium text-gray-900">{r.licensePlate}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.assetType}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.ownershipType}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.carrier}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.zone}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.expiryDate}</td>
                <td className="py-3 px-3 text-xs font-medium">
                  <span className={r.daysToExpiry < 0 ? 'text-red-600' : r.daysToExpiry <= 30 ? 'text-orange-500' : 'text-gray-700'}>
                    {r.daysToExpiry < 0 ? `${Math.abs(r.daysToExpiry)} days ago` : `${r.daysToExpiry} days`}
                  </span>
                </td>
                <td className="py-3 px-3"><StatusBadge status={r.status} /></td>
                <td className="py-3 px-3">
                  <ActionsDropdown actions={[
                    { label: 'View details', onClick: () => {} },
                    { label: 'Renew', onClick: () => {} },
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}

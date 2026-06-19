'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { carriers } from '@/lib/mock/carriers';
import { Plus } from 'lucide-react';

const PER_PAGE = 10;

export default function CarriersPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [region, setRegion] = useState('All');
  const [country, setCountry] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = carriers.filter((c) => {
    const q = search.toLowerCase();
    return (
      (!q || c.carrierId.toLowerCase().includes(q) || c.sapCode.includes(q) || c.email.toLowerCase().includes(q)) &&
      (status === 'All' || c.status === status) &&
      (country === 'All' || c.country === country)
    );
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <AppShell title="Carriers">
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SearchInput placeholder="Search" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          <FilterDropdown label="Region" value={region} options={['AB', 'LG', 'KN', 'GA', 'NA']} onChange={setRegion} />
          <FilterDropdown label="Status" value={status} options={['Active', 'Inactive']} onChange={setStatus} />
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Ghana', 'Kenya', 'Senegal', 'Zimbabwe', 'DRC', 'Sierra Leone']} onChange={setCountry} />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A100] text-white text-xs font-medium rounded hover:bg-[#a07d00] whitespace-nowrap">
            <Plus size={13} /> Add Carrier
          </button>
          <div className="ml-auto"><Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} /></div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">SAP Code</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Carrier ID</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Site</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">State</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Region</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Country</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Email</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={10} className="py-12 text-center text-gray-400 text-sm">No carriers found</td></tr>
            )}
            {paged.map((c) => (
              <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-500 text-xs">{c.sn}.</td>
                <td className="py-3 px-3 text-xs text-gray-700">{c.sapCode}</td>
                <td className="py-3 px-3 text-xs font-medium text-gray-900">{c.carrierId}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{c.site}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{c.state}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{c.region}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{c.country}</td>
                <td className="py-3 px-3 text-xs text-blue-600">{c.email}</td>
                <td className="py-3 px-3"><StatusBadge status={c.status} /></td>
                <td className="py-3 px-3">
                  <ActionsDropdown actions={[
                    { label: 'Edit carrier', onClick: () => {} },
                    { label: 'Deactivate', onClick: () => {}, danger: true },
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

'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { drivers } from '@/lib/mock/drivers';
import { Plus } from 'lucide-react';

const PER_PAGE = 10;

export default function DriversPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [opType, setOpType] = useState('All');
  const [country, setCountry] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = drivers.filter((d) => {
    const q = search.toLowerCase();
    return (
      (!q || d.driverName.toLowerCase().includes(q) || d.email.toLowerCase().includes(q) || d.licenceNumber.toLowerCase().includes(q)) &&
      (status === 'All' || d.status === status) &&
      (opType === 'All' || d.opType === opType) &&
      (country === 'All' || d.country === country)
    );
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <AppShell title="Drivers">
      <div className="flex flex-col gap-2 mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SearchInput placeholder="Search" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          <FilterDropdown label="Op. Type" value={opType} options={['T1', 'T2']} onChange={setOpType} />
          <FilterDropdown label="Status" value={status} options={['Active', 'Inactive', 'Expiring soon']} onChange={setStatus} />
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Ghana', 'Kenya', 'Tanzania', 'Zimbabwe']} onChange={setCountry} />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A100] text-white text-xs font-medium rounded hover:bg-[#a07d00] whitespace-nowrap">
            <Plus size={13} /> Add Driver
          </button>
          <div className="ml-auto"><Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} /></div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Driver Name</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Driver Code</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Grouping</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Email Address</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Licence Number</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Company/Carrier</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Site</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Op. Type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={11} className="py-12 text-center text-gray-400 text-sm">No drivers found</td></tr>
            )}
            {paged.map((d) => (
              <tr key={d.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-500 text-xs">{d.sn}.</td>
                <td className="py-3 px-3 text-xs font-medium text-gray-900">{d.driverName}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.driverCode}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.grouping}</td>
                <td className="py-3 px-3 text-xs text-blue-600">{d.email}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.licenceNumber}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.companyCarrier}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.site}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{d.opType}</td>
                <td className="py-3 px-3"><StatusBadge status={d.status} /></td>
                <td className="py-3 px-3">
                  <ActionsDropdown actions={[
                    { label: 'Edit driver', onClick: () => {} },
                    { label: 'Reactivate', onClick: () => {} },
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

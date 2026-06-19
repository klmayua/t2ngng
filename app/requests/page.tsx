'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { requests } from '@/lib/mock/requests';
import { Download } from 'lucide-react';

type Tab = 'truck' | 'trailer' | 'forklift';
const PER_PAGE = 10;

export default function RequestsPage() {
  const [tab, setTab] = useState<Tab>('truck');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const tabData = requests.filter((r) => r.category === tab);
  const filtered = tabData.filter((r) => {
    const q = search.toLowerCase();
    return (
      (!q || r.licensePlate.toLowerCase().includes(q) || r.carrierName.toLowerCase().includes(q) || r.t1FleetId.includes(q)) &&
      (status === 'All' || r.status === status)
    );
  });

  const counts = { truck: requests.filter(r => r.category === 'truck').length, trailer: requests.filter(r => r.category === 'trailer').length, forklift: requests.filter(r => r.category === 'forklift').length };
  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const tabs: { key: Tab; label: string }[] = [
    { key: 'truck', label: 'Truck Requests' },
    { key: 'trailer', label: 'Trailer Requests' },
    { key: 'forklift', label: 'Forklift Requests' },
  ];

  return (
    <AppShell title="Requests">
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => { setTab(key); setPage(1); }}
            className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-colors ${tab === key ? 'bg-[#C9A100] text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            {label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${tab === key ? 'bg-black/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
              {counts[key]}
            </span>
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 flex-shrink-0">
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white text-xs text-gray-700 rounded hover:bg-gray-50 whitespace-nowrap">
            <Download size={13} /> Export
          </button>
          <Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
        <SearchInput placeholder="Search" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
        <FilterDropdown label="Type" value="All" options={['ADD TRUCK', 'EDIT TRUCK', 'DELETE TRUCK', 'MANUALLY VALIDATE']} onChange={() => {}} />
        <FilterDropdown label="Status" value={status} options={['Pending with BLM', 'Pending with Finance', 'Pending with control owner', 'Approved', 'Declined by finance', 'Declined by BLM', 'Declined by control owner']} onChange={setStatus} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T1 Fleet ID</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T2 Fleet ID</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">License Plate</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Carrier Name</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Request Type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Request Date</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={9} className="py-12 text-center text-gray-400 text-sm">No requests found</td></tr>
            )}
            {paged.map((r) => (
              <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-500 text-xs">{r.sn}.</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.t1FleetId}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.t2FleetId}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.licensePlate}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.carrierName}</td>
                <td className="py-3 px-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                    r.requestType === 'DELETE TRUCK' ? 'border-red-300 text-red-600' :
                    r.requestType === 'EDIT TRUCK' ? 'border-orange-300 text-orange-600' :
                    r.requestType === 'MANUALLY VALIDATE' ? 'border-purple-300 text-purple-600' :
                    'border-gray-300 text-gray-600'
                  }`}>{r.requestType}</span>
                </td>
                <td className="py-3 px-3 text-xs text-gray-500">{r.requestDate}</td>
                <td className="py-3 px-3"><StatusBadge status={r.status} /></td>
                <td className="py-3 px-3">
                  <ActionsDropdown actions={[
                    { label: 'View details', onClick: () => {} },
                    { label: 'Approve', onClick: () => {} },
                    { label: 'Decline', onClick: () => {}, danger: true },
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

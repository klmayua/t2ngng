'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { trucks, trailers, forklifts, Truck } from '@/lib/mock/trucks';
import { Download, Plus, Trash2 } from 'lucide-react';

type Tab = 'Truck' | 'Trailer' | 'Forklift';

const PER_PAGE = 10;

export default function AssetsPage() {
  const [tab, setTab] = useState<Tab>('Truck');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [zone, setZone] = useState('All');
  const [bu, setBu] = useState('All');
  const [country, setCountry] = useState('All');

  const dataMap: Record<Tab, Truck[]> = { Truck: trucks, Trailer: trailers, Forklift: forklifts };
  const raw = dataMap[tab];

  const filtered = raw.filter((t) => {
    const q = search.toLowerCase();
    return (
      (!q || t.licensePlate.toLowerCase().includes(q) || t.carrier.toLowerCase().includes(q) || t.t1FleetId.toLowerCase().includes(q)) &&
      (zone === 'All' || t.zone === zone) &&
      (bu === 'All' || t.bu === bu) &&
      (country === 'All' || t.country === country)
    );
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <AppShell title="Assets">
      <div className="flex gap-6 border-b border-gray-200 mb-5">
        {(['Truck', 'Trailer', 'Forklift'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setPage(1); }}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${tab === t ? 'border-[#C9A100] text-[#C9A100]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SearchInput placeholder={`Search`} value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          <FilterDropdown label="Zone" value={zone} options={['NG01', 'NG02', 'NG03', 'KE01', 'GH01', 'TZ01']} onChange={setZone} />
          <FilterDropdown label="BU" value={bu} options={['BU NG', 'BU SE', 'BU SA']} onChange={setBu} />
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Kenya', 'Ghana', 'Tanzania', 'Mozambique']} onChange={setCountry} />
          <FilterDropdown label="ERP status" value="All" options={['Active', 'Inactive', 'Deleted', 'New']} onChange={() => {}} />
          <FilterDropdown label="Validation" value="All" options={['GPS Validated', 'Manually Validated', 'To be validated']} onChange={() => {}} />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A100] text-white text-xs font-medium rounded hover:bg-[#a07d00] whitespace-nowrap">
            <Plus size={13} /> Add Asset
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 text-white text-xs font-medium rounded hover:bg-red-600 whitespace-nowrap">
            <Trash2 size={13} /> Delete
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white text-xs text-gray-700 rounded hover:bg-gray-50 whitespace-nowrap">
            <Download size={13} /> Export
          </button>
          <div className="ml-auto"><Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} /></div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T1 Fleet ID</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T2 Fleet ID</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Carrier</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Licence Plate</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Site</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Source</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">VIN</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Ownership</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Op. Type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Last signal</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T1 ERP</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">T2 ERP</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Validation</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={15} className="py-12 text-center text-gray-400 text-sm">No assets found</td></tr>
            )}
            {paged.map((t) => (
              <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-500 text-xs">{t.sn}.</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.t1FleetId}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.t2FleetId}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.carrier}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.licensePlate}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.site}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.source}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.vin}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.ownershipType}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{t.operationType}</td>
                <td className="py-3 px-3 text-xs text-gray-500">{t.lastSignalAt}</td>
                <td className="py-3 px-3"><StatusBadge status={t.t1ErpStatus} /></td>
                <td className="py-3 px-3"><StatusBadge status={t.t2ErpStatus} /></td>
                <td className="py-3 px-3"><StatusBadge status={t.validationStatus} /></td>
                <td className="py-3 px-3">
                  <ActionsDropdown actions={[
                    { label: 'Edit details', onClick: () => {} },
                    { label: 'Reactivate', onClick: () => {} },
                    { label: 'Manually validate', onClick: () => {} },
                    { label: 'Delete', onClick: () => {}, danger: true },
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

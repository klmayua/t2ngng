'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { auditRecords } from '@/lib/mock/audit';
import { CheckCircle, RefreshCw } from 'lucide-react';

type Tab = 'validated' | 'non-validated';
const PER_PAGE = 10;

export default function AuditPage() {
  const [tab, setTab] = useState<Tab>('validated');
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = auditRecords.filter((r) => {
    const q = search.toLowerCase();
    const matchTab = tab === 'validated' ? r.validated : !r.validated;
    return (
      matchTab &&
      (!q || r.licensePlate.toLowerCase().includes(q) || r.site.toLowerCase().includes(q)) &&
      (country === 'All' || r.country === country)
    );
  });

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <AppShell title="Asset audit">
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex gap-6 border-b border-gray-200">
          {(['validated', 'non-validated'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setPage(1); }}
              className={`pb-3 text-sm font-medium border-b-2 capitalize transition-colors ${tab === t ? 'border-[#C9A100] text-[#C9A100]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {t === 'validated' ? 'Validated assets' : 'Non Validated Assets'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A100] text-white text-xs font-medium rounded hover:bg-[#a07d00] whitespace-nowrap">
            <CheckCircle size={13} /> Approve
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 bg-white text-xs text-gray-700 rounded hover:bg-gray-50 whitespace-nowrap">
            <RefreshCw size={13} /> Refresh
          </button>
          <div className="ml-auto"><Pagination current={page} total={total} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} /></div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
        <SearchInput placeholder="Search" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
        <FilterDropdown label="Country" value={country} options={['Nigeria', 'Tanzania', 'Ghana', 'Kenya']} onChange={setCountry} />
        <FilterDropdown label="Site" value="All" options={['Abuja depot', 'Arusha TBL', 'Lagos Depot']} onChange={() => {}} />
        <FilterDropdown label="Asset type" value="All" options={['Heavy duty', 'Medium duty']} onChange={() => {}} />
        <FilterDropdown label="Validation" value="All" options={['Verified', 'Outstanding']} onChange={() => {}} />
        <FilterDropdown label="Photo" value="All" options={['AUD', 'CHG']} onChange={() => {}} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="py-3 px-3 w-8"></th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">S/N</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Country</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Site</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Licence plate</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Asset type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Ownership type</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Validation status</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Photo verification</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Last quarter validation</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Last photo verified date</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Last audit status</th>
              <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Current audit date</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={14} className="py-12 text-center text-gray-400 text-sm">No records found</td></tr>
            )}
            {paged.map((r) => (
              <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="py-3 px-3 text-xs text-gray-500">{r.sn}.</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.country}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.site}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.licensePlate}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.assetType}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.ownershipType}</td>
                <td className="py-3 px-3"><StatusBadge status={r.validationStatus} /></td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.photoVerification}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.lastQuarterValidation}</td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.lastPhotoVerifiedDate}</td>
                <td className="py-3 px-3"><StatusBadge status={r.lastAuditStatus} /></td>
                <td className="py-3 px-3 text-xs text-gray-700">{r.currentAuditDate}</td>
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

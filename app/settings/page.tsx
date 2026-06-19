'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { Settings, Globe, Plus, Trash2 } from 'lucide-react';

type Tab = 'policy' | 'country';

const policyConfig = [
  { id: 'p1', name: 'Audit frequency', value: 'Quarterly', description: 'How often assets must be audited' },
  { id: 'p2', name: 'Photo verification required', value: 'Yes', description: 'Require photo for asset validation' },
  { id: 'p3', name: 'GPS validation window', value: '72 hours', description: 'Time allowed for GPS signal validation' },
  { id: 'p4', name: 'Expiry warning threshold', value: '30 days', description: 'Days before expiry to raise alert' },
  { id: 'p5', name: 'Max request approval levels', value: '3', description: 'Number of approval stages for requests' },
];

const countryPolicies = [
  { id: 'c1', country: 'Nigeria', bu: 'BU NG', auditFreq: 'Quarterly', photoReq: true, active: true },
  { id: 'c2', country: 'Ghana', bu: 'BU NG', auditFreq: 'Bi-Annual', photoReq: true, active: true },
  { id: 'c3', country: 'Kenya', bu: 'BU SA', auditFreq: 'Quarterly', photoReq: false, active: true },
  { id: 'c4', country: 'Tanzania', bu: 'BU SE', auditFreq: 'Annual', photoReq: true, active: true },
  { id: 'c5', country: 'Mozambique', bu: 'BU SE', auditFreq: 'Quarterly', photoReq: false, active: false },
  { id: 'c6', country: 'South Africa', bu: 'BU SA', auditFreq: 'Quarterly', photoReq: true, active: true },
];

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>('policy');

  return (
    <AppShell title="Settings">
      <div className="flex gap-6 border-b border-gray-200 mb-6">
        <button
          onClick={() => setTab('policy')}
          className={`flex items-center gap-1.5 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'policy' ? 'border-[#C9A100] text-[#C9A100]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <Settings size={14} /> Policy configuration
        </button>
        <button
          onClick={() => setTab('country')}
          className={`flex items-center gap-1.5 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === 'country' ? 'border-[#C9A100] text-[#C9A100]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <Globe size={14} /> Country policy assignment
        </button>
      </div>

      {tab === 'policy' && (
        <div className="max-w-2xl">
          <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
            {policyConfig.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{p.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded">{p.value}</span>
                  <button className="text-xs text-[#C9A100] hover:underline">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'country' && (
        <div>
          <div className="flex justify-end mb-4">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-[#C9A100] text-white text-sm font-medium rounded hover:bg-[#a07d00]">
              <Plus size={15} /> Add Country
            </button>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">Country</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Business Unit</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Audit Frequency</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Photo Required</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
                  <th className="py-3 px-3"></th>
                </tr>
              </thead>
              <tbody>
                {countryPolicies.map((c) => (
                  <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{c.country}</td>
                    <td className="py-3 px-3 text-xs text-gray-700">{c.bu}</td>
                    <td className="py-3 px-3 text-xs text-gray-700">{c.auditFreq}</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.photoReq ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {c.photoReq ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                        {c.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <button className="text-xs text-[#C9A100] hover:underline">Edit</button>
                        <button className="text-xs text-red-500 hover:underline"><Trash2 size={12} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AppShell>
  );
}

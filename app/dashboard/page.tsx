'use client';
import AppShell from '@/components/layout/AppShell';
import FilterDropdown from '@/components/ui/FilterDropdown';
import { useState } from 'react';
import { assetClassification, photoVerification, dashboardStats } from '@/lib/mock/dashboard';
import { Truck, Users, Building2, ClipboardList } from 'lucide-react';

const statCards = [
  { label: 'Total Trucks', value: dashboardStats.totalTrucks, icon: Truck, color: 'text-[#C9A100]' },
  { label: 'Total Trailers', value: dashboardStats.totalTrailers, icon: Truck, color: 'text-blue-600' },
  { label: 'Active Drivers', value: dashboardStats.activeDrivers, icon: Users, color: 'text-green-600' },
  { label: 'Pending Requests', value: dashboardStats.pendingRequests, icon: ClipboardList, color: 'text-orange-500' },
];

export default function DashboardPage() {
  const [country, setCountry] = useState('All');
  const [site, setSite] = useState('All');
  const [assetType, setAssetType] = useState('All');
  const [truckClass, setTruckClass] = useState('All');

  return (
    <AppShell title="Dashboard">
      <div className="grid grid-cols-2 md:flex gap-3 md:gap-4 mb-5 md:mb-6">
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-lg border border-gray-200 p-3 md:p-4 flex items-center gap-2 md:gap-3">
            <Icon size={24} className={color} />
            <div>
              <p className="text-xl md:text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Ghana', 'Kenya', 'Tanzania']} onChange={setCountry} />
          <FilterDropdown label="Site" value={site} options={['Abuja Depot', 'Lagos Depot', 'Nairobi Hub']} onChange={setSite} />
          <FilterDropdown label="Asset type" value={assetType} options={['Truck', 'Trailer', 'Forklift']} onChange={setAssetType} />
          <FilterDropdown label="Truck classification" value={truckClass} options={['Heavy duty', 'Medium duty', 'Light duty']} onChange={setTruckClass} />
        </div>

        <h2 className="text-sm font-semibold text-gray-900 mb-3">Asset Classification</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 pr-4 text-gray-500 font-medium text-xs">Truck</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Owned</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Operating lease</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Dedicated 3PL</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">SPOT</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Long term service 3PL</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Rental</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Financial lease</th>
                <th className="text-right py-2 pl-3 text-gray-500 font-medium text-xs">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {assetClassification.map((row) => (
                <tr key={row.category} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2 pr-4 text-gray-700 text-xs">{row.category}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.owned}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.operatingLease}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.dedicated3PL}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.spot}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.longTermService3PL}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.rental}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.financialLease}</td>
                  <td className="py-2 pl-3 text-right font-semibold text-gray-900 text-xs">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-5">
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
          <FilterDropdown label="Country" value={country} options={['Nigeria', 'Ghana', 'Kenya']} onChange={setCountry} />
          <FilterDropdown label="Site" value={site} options={['All Sites']} onChange={setSite} />
          <FilterDropdown label="Asset type" value={assetType} options={['Truck', 'Trailer']} onChange={setAssetType} />
          <FilterDropdown label="ERP status" value="All" options={['Active', 'Inactive']} onChange={() => {}} />
        </div>

        <h2 className="text-sm font-semibold text-gray-900 mb-3">Photo verification progress</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 pr-4 text-gray-500 font-medium text-xs w-20">BU</th>
                <th className="text-left py-2 px-3 text-gray-500 font-medium text-xs">Country</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Number of assets</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Photo verified assets</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">GPS validated</th>
                <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs">Assets outstanding</th>
                <th className="text-right py-2 pl-3 text-gray-500 font-medium text-xs">Completion (%)</th>
                <th className="py-2 pl-3"></th>
              </tr>
            </thead>
            <tbody>
              {photoVerification.map((row, i) => (
                <tr key={i} className={`border-b border-gray-50 hover:bg-gray-50 ${row.isTotalRow ? 'font-semibold' : ''}`}>
                  <td className="py-2 pr-4 text-gray-700 text-xs">{row.bu}</td>
                  <td className="py-2 px-3 text-gray-700 text-xs">{row.country}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.numberOfAssets}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.photoVerifiedAssets}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.gpsValidated}</td>
                  <td className="py-2 px-3 text-right text-gray-700 text-xs">{row.assetsOutstanding}</td>
                  <td className="py-2 pl-3 text-right text-gray-700 text-xs">{row.completionPct}</td>
                  <td className="py-2 pl-3 text-right">
                    {!row.isTotalRow && row.isSubRow && (
                      <button className="text-xs text-[#C9A100] border border-[#C9A100] px-2 py-0.5 rounded hover:bg-yellow-50">
                        View sites »
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

'use client';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import StatusBadge from '@/components/ui/StatusBadge';
import FilterDropdown from '@/components/ui/FilterDropdown';
import SearchInput from '@/components/ui/SearchInput';
import Pagination from '@/components/ui/Pagination';
import ActionsDropdown from '@/components/ui/ActionsDropdown';
import { users, roles, permissions } from '@/lib/mock/users';
import { Plus, Shield, Key } from 'lucide-react';

type Tab = 'users' | 'roles' | 'permissions';
const PER_PAGE = 10;

export default function UsersPage() {
  const [tab, setTab] = useState<Tab>('users');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      (!q || u.fullName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
      (status === 'All' || u.status === status)
    );
  });

  return (
    <AppShell title="Users">
      <div className="flex gap-6 border-b border-gray-200 mb-5">
        {([
          { key: 'users', label: 'Users', icon: null },
          { key: 'roles', label: 'Roles', icon: Shield },
          { key: 'permissions', label: 'Permissions', icon: Key },
        ] as { key: Tab; label: string; icon: any }[]).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => { setTab(key); setPage(1); }}
            className={`flex items-center gap-1.5 pb-3 text-sm font-medium border-b-2 transition-colors ${tab === key ? 'border-[#C9A100] text-[#C9A100]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            {Icon && <Icon size={14} />} {label}
          </button>
        ))}
      </div>

      {tab === 'users' && (
        <>
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <SearchInput placeholder="Search" value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
              <FilterDropdown label="Status" value={status} options={['Active', 'Inactive', 'Pending']} onChange={setStatus} />
              <FilterDropdown label="Role" value="All" options={['Super Admin', 'Admin', 'BLM', 'Finance', 'Control Owner', 'Viewer']} onChange={() => {}} />
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A100] text-white text-xs font-medium rounded hover:bg-[#a07d00] whitespace-nowrap">
                <Plus size={13} /> Add User
              </button>
              <div className="ml-auto"><Pagination current={page} total={filteredUsers.length} perPage={PER_PAGE} onPrev={() => setPage((p) => Math.max(1, p - 1))} onNext={() => setPage((p) => p + 1)} /></div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">S/N</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Full Name</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Email</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Role</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Company</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Country</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Last Login</th>
                  <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Status</th>
                  <th className="py-3 px-3"></th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((u) => (
                  <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-xs text-gray-500">{u.sn}.</td>
                    <td className="py-3 px-3 text-xs font-medium text-gray-900">{u.fullName}</td>
                    <td className="py-3 px-3 text-xs text-blue-600">{u.email}</td>
                    <td className="py-3 px-3 text-xs text-gray-700">{u.role}</td>
                    <td className="py-3 px-3 text-xs text-gray-700">{u.company}</td>
                    <td className="py-3 px-3 text-xs text-gray-700">{u.country}</td>
                    <td className="py-3 px-3 text-xs text-gray-500">{u.lastLogin}</td>
                    <td className="py-3 px-3"><StatusBadge status={u.status} /></td>
                    <td className="py-3 px-3">
                      <ActionsDropdown actions={[
                        { label: 'Edit user', onClick: () => {} },
                        { label: 'Change role', onClick: () => {} },
                        { label: 'Deactivate', onClick: () => {}, danger: true },
                      ]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'roles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map((r) => (
            <div key={r.id} className="bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-[#C9A100]" />
                  <h3 className="font-semibold text-gray-900 text-sm">{r.name}</h3>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{r.userCount} users</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{r.description}</p>
              <div className="flex flex-wrap gap-1">
                {r.permissions.map((p) => (
                  <span key={p} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{p}</span>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <button className="text-xs text-[#C9A100] hover:underline">Edit</button>
                <button className="text-xs text-red-500 hover:underline">Delete</button>
              </div>
            </div>
          ))}
          <button className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-lg p-5 text-sm text-gray-400 hover:border-[#C9A100] hover:text-[#C9A100] transition-colors">
            <Plus size={16} /> New Role
          </button>
        </div>
      )}

      {tab === 'permissions' && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-xs text-gray-500 font-medium">Permission</th>
                <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Endpoint</th>
                <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Method</th>
                <th className="text-left py-3 px-3 text-xs text-gray-500 font-medium">Description</th>
                <th className="py-3 px-3"></th>
              </tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-xs font-mono font-medium text-gray-900">{p.name}</td>
                  <td className="py-3 px-3 text-xs font-mono text-gray-500">{p.endpoint}</td>
                  <td className="py-3 px-3 text-xs font-mono text-blue-600">{p.method}</td>
                  <td className="py-3 px-3 text-xs text-gray-600">{p.description}</td>
                  <td className="py-3 px-3">
                    <ActionsDropdown actions={[
                      { label: 'Edit', onClick: () => {} },
                      { label: 'Delete', onClick: () => {}, danger: true },
                    ]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppShell>
  );
}

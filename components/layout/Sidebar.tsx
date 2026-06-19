'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Truck, Users, Building2, ClipboardList,
  ClipboardCheck, AlertTriangle, Settings, Home,
} from 'lucide-react';
import clsx from 'clsx';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assets', label: 'Assets', icon: Truck },
  { href: '/drivers', label: 'Drivers', icon: Users },
  { href: '/carriers', label: 'Carriers', icon: Building2 },
  { href: '/requests', label: 'Requests', icon: ClipboardList },
  { href: '/audit', label: 'Asset Audit', icon: ClipboardCheck },
  { href: '/expiry', label: 'Asset Expiry', icon: AlertTriangle },
  { href: '/users', label: 'Users', icon: Users },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-[72px] bg-black flex-col items-center py-4 z-40">
      <Link href="/" className="mb-6 flex flex-col items-center">
        <div className="w-9 h-9 rounded bg-[#C9A100] flex items-center justify-center">
          <Truck size={18} className="text-black" />
        </div>
        <span className="text-[9px] text-gray-400 mt-1 font-medium leading-tight text-center">Asset<br />MGT</span>
      </Link>

      <nav className="flex flex-col gap-1 w-full px-2 flex-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex flex-col items-center gap-0.5 py-2 rounded text-[10px] transition-colors',
                active
                  ? 'text-[#C9A100]'
                  : 'text-gray-500 hover:text-gray-300'
              )}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span className="leading-tight text-center">{label.split(' ').map((w, i) => <span key={i} className="block">{w}</span>)}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

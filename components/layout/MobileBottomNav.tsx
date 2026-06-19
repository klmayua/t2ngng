'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Truck, Users, Building2,
  ClipboardList, ClipboardCheck, AlertTriangle, Settings,
} from 'lucide-react';
import clsx from 'clsx';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assets', label: 'Assets', icon: Truck },
  { href: '/drivers', label: 'Drivers', icon: Users },
  { href: '/carriers', label: 'Carriers', icon: Building2 },
  { href: '/requests', label: 'Requests', icon: ClipboardList },
  { href: '/audit', label: 'Audit', icon: ClipboardCheck },
  { href: '/expiry', label: 'Expiry', icon: AlertTriangle },
  { href: '/users', label: 'Users', icon: Users },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-gray-800 flex md:hidden overflow-x-auto scrollbar-none">
      {nav.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + '/');
        return (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex flex-col items-center justify-center gap-0.5 min-w-[64px] flex-1 py-2 text-[9px] font-medium transition-colors flex-shrink-0',
              active ? 'text-[#C9A100]' : 'text-gray-500'
            )}
          >
            <Icon size={19} strokeWidth={active ? 2.5 : 1.8} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

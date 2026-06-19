'use client';
import { useState } from 'react';
import { ChevronDown, User, LogOut, Settings } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 md:left-[72px] right-0 h-14 md:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 z-30">
      <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <ChevronDown size={14} />
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-50">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">Uchem Okafor</p>
              <p className="text-xs text-gray-500">Super Admin</p>
            </div>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
              <Settings size={14} /> Settings
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
              <LogOut size={14} /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

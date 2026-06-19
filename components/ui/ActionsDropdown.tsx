'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface ActionsDropdownProps {
  actions: { label: string; onClick: () => void; danger?: boolean }[];
}

export default function ActionsDropdown({ actions }: ActionsDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded bg-white text-sm text-gray-700 hover:bg-gray-50"
      >
        Actions <ChevronDown size={13} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-1 w-44 bg-white border border-gray-200 rounded shadow-lg">
          {actions.map((action) => (
            <button
              key={action.label}
              onClick={() => { action.onClick(); setOpen(false); }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${action.danger ? 'text-red-600' : 'text-gray-700'}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

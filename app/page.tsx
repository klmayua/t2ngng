import Link from "next/link";
import {
  LayoutDashboard, Truck, Users, Building2,
  ClipboardList, ClipboardCheck, AlertTriangle, Settings,
} from "lucide-react";

const modules = [
  { href: "/dashboard", label: "Dashboard", description: "Asset classification & photo verification progress", icon: LayoutDashboard, color: "bg-blue-50 border-blue-200", iconColor: "text-blue-600" },
  { href: "/assets", label: "Assets", description: "Trucks, Trailers & Forklifts management", icon: Truck, color: "bg-yellow-50 border-yellow-200", iconColor: "text-[#C9A100]" },
  { href: "/drivers", label: "Drivers", description: "Driver records, licences & status tracking", icon: Users, color: "bg-green-50 border-green-200", iconColor: "text-green-600" },
  { href: "/carriers", label: "Carriers", description: "Carrier companies & SAP code management", icon: Building2, color: "bg-purple-50 border-purple-200", iconColor: "text-purple-600" },
  { href: "/requests", label: "Requests", description: "Truck, Trailer & Forklift approval workflows", icon: ClipboardList, color: "bg-orange-50 border-orange-200", iconColor: "text-orange-600" },
  { href: "/audit", label: "Asset Audit", description: "Validated & non-validated asset audit records", icon: ClipboardCheck, color: "bg-teal-50 border-teal-200", iconColor: "text-teal-600" },
  { href: "/expiry", label: "Asset Expiry", description: "Expiring & expired asset tracking", icon: AlertTriangle, color: "bg-red-50 border-red-200", iconColor: "text-red-600" },
  { href: "/users", label: "Users", description: "User accounts, roles & permissions", icon: Users, color: "bg-indigo-50 border-indigo-200", iconColor: "text-indigo-600" },
  { href: "/settings", label: "Settings", description: "Policy configuration & country assignments", icon: Settings, color: "bg-gray-50 border-gray-200", iconColor: "text-gray-600" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <header className="bg-black text-white px-4 md:px-8 py-4 md:py-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded bg-[#C9A100] flex items-center justify-center">
          <Truck size={20} className="text-black" />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none">Asset MGT</h1>
          <p className="text-xs text-gray-400 mt-0.5">AB InBev Carriers — Super Admin Portal</p>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-6 py-6 md:py-10">
        <div className="mb-5 md:mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Welcome back, Uchem</h2>
          <p className="text-gray-500 mt-1">Select a module to get started</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {modules.map(({ href, label, description, icon: Icon, color, iconColor }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-start gap-4 p-5 rounded-xl border bg-white hover:shadow-md transition-shadow group`}
            >
              <div className={`w-11 h-11 rounded-lg ${color} border flex items-center justify-center flex-shrink-0`}>
                <Icon size={22} className={iconColor} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-[#C9A100] transition-colors">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-xl border bg-white">
          <p className="text-xs text-gray-400 text-center">Spotlight T2 NGNG · Asset Management Console · Demo Build · All data is mock</p>
        </div>
      </main>
    </div>
  );
}

import Sidebar from './Sidebar';
import Header from './Header';
import MobileBottomNav from './MobileBottomNav';

interface AppShellProps {
  title: string;
  children: React.ReactNode;
}

export default function AppShell({ title, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Sidebar />
      <Header title={title} />
      <main className="ml-0 md:ml-[72px] pt-14 md:pt-16 pb-20 md:pb-0 min-h-screen">
        <div className="p-3 md:p-6">{children}</div>
      </main>
      <MobileBottomNav />
    </div>
  );
}

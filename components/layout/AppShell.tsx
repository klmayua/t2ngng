import Sidebar from './Sidebar';
import Header from './Header';

interface AppShellProps {
  title: string;
  children: React.ReactNode;
}

export default function AppShell({ title, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Sidebar />
      <Header title={title} />
      <main className="ml-[72px] pt-16 min-h-screen">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}

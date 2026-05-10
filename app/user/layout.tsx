// app/users/layout.tsx
import Link from 'next/link';

export default function UsersLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-slate-950 text-slate-200">
      
      {/* Sidebar with Dark Style */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col gap-4 shadow-xl">
        <h2 className="text-lg font-bold text-white mb-2 tracking-tight">User Dashboard</h2>
        
        <nav className="flex flex-col gap-2">
          <Link 
            href="/user" 
            className="p-3 hover:bg-slate-800 rounded-lg transition-all duration-200 border border-transparent hover:border-slate-700 shadow-sm"
          >
            Users List
          </Link>
          
          <Link 
            href="/Product" 
            className="p-3 hover:bg-slate-800 rounded-lg transition-all duration-200 border border-transparent hover:border-slate-700 text-blue-400 font-medium"
          >
            Go to Products →
          </Link>
          
          <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-500 uppercase tracking-widest">
            Settings & Profiles
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
      
    </div>
  );
}
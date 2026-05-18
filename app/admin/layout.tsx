import Link from "next/link";
import { LayoutDashboard, FolderOpen, Plus, Settings } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 bg-[#0A3D2E] text-white flex flex-col flex-shrink-0">
        <div className="px-5 py-5 border-b border-white/10">
          <div className="text-base font-semibold tracking-tight">Facktor</div>
          <div className="text-xs text-white/50 mt-0.5">Admin Portal</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link href="/admin" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <FolderOpen size={16} /> All Projects
          </Link>
          <Link href="/admin/projects/new" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors">
            <Plus size={16} /> New Project
          </Link>
        </nav>
        <div className="px-3 py-4 border-t border-white/10">
          <Link href="/admin/settings" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white transition-colors">
            <Settings size={16} /> Settings
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto bg-[#F7F6F3]">
        {children}
      </main>
    </div>
  );
}

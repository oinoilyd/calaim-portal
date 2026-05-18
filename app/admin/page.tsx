import { getAllProjects } from "@/lib/projects";
import Link from "next/link";
import { Plus, ExternalLink, Edit2, Circle } from "lucide-react";

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-50 text-green-700",
  paused: "bg-amber-50 text-amber-700",
  expired: "bg-gray-100 text-gray-500",
};

export default function AdminDashboard() {
  const projects = getAllProjects();

  const active = projects.filter((p) => p.status === "active").length;
  const paused = projects.filter((p) => p.status === "paused").length;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-500 mt-0.5">{projects.length} total · {active} active · {paused} paused</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 bg-[#0A3D2E] text-white text-sm px-4 py-2.5 rounded-lg hover:bg-[#0F5C45] transition-colors font-medium"
        >
          <Plus size={16} /> New project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
          <p className="text-gray-400 text-sm">No projects yet.</p>
          <Link href="/admin/projects/new" className="inline-block mt-4 text-sm text-[#0A3D2E] underline">
            Create your first project
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <div key={project.slug} className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-medium text-gray-900">{project.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLES[project.status]}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{project.clientOrg} · {project.program}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {project.documents.length} docs · Closed {project.closedDate}
                  {project.accessCode && " · 🔒 Password protected"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/portal/${project.slug}`}
                  target="_blank"
                  className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  <ExternalLink size={13} /> View portal
                </Link>
                <Link
                  href={`/admin/projects/${project.slug}`}
                  className="flex items-center gap-1.5 text-xs text-[#0A3D2E] border border-[#0A3D2E]/30 px-3 py-1.5 rounded-lg hover:bg-[#0A3D2E] hover:text-white transition-colors"
                >
                  <Edit2 size={13} /> Manage
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

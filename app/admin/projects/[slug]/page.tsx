"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Project, DocTag, DocType } from "@/lib/types";
import { ArrowLeft, ExternalLink, Trash2, Plus, Upload, Save, CheckCircle } from "lucide-react";
import Link from "next/link";

const TAG_OPTIONS: DocTag[] = ["memo", "guide", "training", "report", "other"];
const TYPE_OPTIONS: DocType[] = ["pdf", "docx", "pptx", "xlsx", "link"];

export default function ProjectAdminPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"overview" | "docs" | "settings">("overview");

  const [newDoc, setNewDoc] = useState({ name: "", type: "pdf" as DocType, tag: "memo" as DocTag, date: "", size: "", path: "" });

  useEffect(() => {
    fetch(`/api/projects/${slug}`)
      .then((r) => r.json())
      .then((data) => { setProject(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  const save = async (updated: Project) => {
    setSaving(true);
    await fetch(`/api/projects/${slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addDoc = () => {
    if (!newDoc.name || !newDoc.path) return alert("Document name and path are required.");
    const updated = {
      ...project!,
      documents: [
        ...project!.documents,
        { ...newDoc, id: Date.now().toString() },
      ],
    };
    setProject(updated);
    save(updated);
    setNewDoc({ name: "", type: "pdf", tag: "memo", date: "", size: "", path: "" });
  };

  const removeDoc = (id: string) => {
    const updated = { ...project!, documents: project!.documents.filter((d) => d.id !== id) };
    setProject(updated);
    save(updated);
  };

  const updateStatus = (status: Project["status"]) => {
    const updated = { ...project!, status };
    setProject(updated);
    save(updated);
  };

  if (loading) return <div className="p-8 text-sm text-gray-400">Loading…</div>;
  if (!project) return <div className="p-8 text-sm text-red-500">Project not found.</div>;

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{project.name}</h1>
            <p className="text-sm text-gray-500">{project.clientOrg}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {saved && <span className="flex items-center gap-1 text-xs text-green-600"><CheckCircle size={13} /> Saved</span>}
          <Link
            href={`/portal/${project.slug}`}
            target="_blank"
            className="flex items-center gap-1.5 text-xs border border-gray-200 px-3 py-1.5 rounded-lg text-gray-600 hover:border-gray-400 transition-colors"
          >
            <ExternalLink size={13} /> View portal
          </Link>
        </div>
      </div>

      {/* Status bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 mb-6">
        <span className="text-sm text-gray-600 font-medium">Portal status:</span>
        {(["active", "paused", "expired"] as const).map((s) => (
          <button
            key={s}
            onClick={() => updateStatus(s)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              project.status === s
                ? s === "active" ? "bg-green-50 border-green-300 text-green-700 font-medium"
                : s === "paused" ? "bg-amber-50 border-amber-300 text-amber-700 font-medium"
                : "bg-gray-100 border-gray-300 text-gray-600 font-medium"
                : "border-gray-200 text-gray-400 hover:border-gray-400"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
        <span className="ml-auto text-xs text-gray-400">
          {project.accessCode ? `🔒 Code: ${project.accessCode}` : "🌐 Public access"}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6 gap-1">
        {(["overview", "docs", "settings"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm border-b-2 transition-colors -mb-px ${
              tab === t ? "border-[#0A3D2E] text-[#0A3D2E] font-medium" : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { val: project.documents.length, label: "Documents" },
            { val: project.status, label: "Status" },
            { val: project.closedDate || "—", label: "Closed" },
          ].map((s, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 text-center">
              <div className="text-2xl font-semibold text-gray-900">{s.val}</div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
          <div className="col-span-3 bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs text-gray-500 mb-2">Client portal URL</p>
            <p className="text-sm font-mono text-[#0A3D2E]">/portal/{project.slug}</p>
            <p className="text-xs text-gray-400 mt-2">Share this link with your client. Prefix with your domain after deploying to Vercel.</p>
          </div>
        </div>
      )}

      {/* DOCS */}
      {tab === "docs" && (
        <div>
          <div className="space-y-2 mb-6">
            {project.documents.map((doc) => (
              <div key={doc.id} className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                  <p className="text-xs text-gray-400">{doc.type.toUpperCase()} · {doc.tag} · {doc.date}</p>
                </div>
                <button
                  onClick={() => removeDoc(doc.id)}
                  className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            {project.documents.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">No documents yet. Add one below.</p>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2"><Plus size={15} /> Add document</h3>
            <div className="space-y-3">
              <input
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20"
                placeholder="Document name *"
                value={newDoc.name}
                onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 bg-white"
                  value={newDoc.type}
                  onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value as DocType })}
                >
                  {TYPE_OPTIONS.map((t) => <option key={t} value={t}>{t.toUpperCase()}</option>)}
                </select>
                <select
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 bg-white"
                  value={newDoc.tag}
                  onChange={(e) => setNewDoc({ ...newDoc, tag: e.target.value as DocTag })}
                >
                  {TAG_OPTIONS.map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20"
                  placeholder="Date (e.g. May 2026)"
                  value={newDoc.date}
                  onChange={(e) => setNewDoc({ ...newDoc, date: e.target.value })}
                />
                <input
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20"
                  placeholder="Size (e.g. 1.2 MB)"
                  value={newDoc.size}
                  onChange={(e) => setNewDoc({ ...newDoc, size: e.target.value })}
                />
              </div>
              <input
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20"
                placeholder="File path * (e.g. /uploads/riverside-county-ecm/memo.pdf)"
                value={newDoc.path}
                onChange={(e) => setNewDoc({ ...newDoc, path: e.target.value })}
              />
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700">
                Upload the file to <code>public/uploads/{project.slug}/</code> in your repo, then paste the path above.
              </div>
              <button
                onClick={addDoc}
                className="w-full bg-[#0A3D2E] text-white text-sm rounded-lg py-2.5 font-medium hover:bg-[#0F5C45] transition-colors"
              >
                Add document
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS */}
      {tab === "settings" && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-4">Project settings</h3>
            <div className="space-y-3">
              {[
                { label: "Project name", key: "name" },
                { label: "Client organization", key: "clientOrg" },
                { label: "Program", key: "program" },
                { label: "Closed date", key: "closedDate" },
                { label: "Lead consultant", key: "leadConsultant" },
                { label: "Access code", key: "accessCode" },
                { label: "Contact email", key: "contactEmail" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="text-xs text-gray-500 block mb-1">{label}</label>
                  <input
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20"
                    value={(project as any)[key] || ""}
                    onChange={(e) => setProject({ ...project, [key]: e.target.value })}
                  />
                </div>
              ))}
              <button
                onClick={() => save(project)}
                disabled={saving}
                className="w-full bg-[#0A3D2E] text-white text-sm rounded-lg py-2.5 font-medium hover:bg-[#0F5C45] transition-colors disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
            <h3 className="text-sm font-medium text-red-700 mb-2">Danger zone</h3>
            <p className="text-xs text-red-500 mb-3">Deleting a project is permanent and cannot be undone.</p>
            <button
              onClick={async () => {
                if (!confirm("Delete this project? This cannot be undone.")) return;
                await fetch(`/api/projects/${slug}`, { method: "DELETE" });
                router.push("/admin");
              }}
              className="text-xs text-red-600 border border-red-300 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
            >
              Delete project
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

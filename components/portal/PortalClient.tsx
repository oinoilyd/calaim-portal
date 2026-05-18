"use client";

import { useState } from "react";
import { Project, Resource, FundingOpportunity } from "@/lib/types";
import {
  FileText, FileSpreadsheet, Presentation, Link2,
  Download, Eye, ExternalLink, Coins, MessageSquare,
  Folder, BookOpen, ChevronRight, CheckCircle, Send,
  Shield, Users, BarChart3, Calendar
} from "lucide-react";

const TAG_COLORS: Record<string, string> = {
  memo: "bg-emerald-50 text-emerald-700",
  guide: "bg-blue-50 text-blue-700",
  training: "bg-amber-50 text-amber-700",
  report: "bg-purple-50 text-purple-700",
  other: "bg-gray-100 text-gray-600",
};

const DOC_ICON_COLORS: Record<string, string> = {
  pdf: "bg-red-50 text-red-600",
  docx: "bg-blue-50 text-blue-600",
  pptx: "bg-orange-50 text-orange-600",
  xlsx: "bg-green-50 text-green-600",
  link: "bg-teal-50 text-teal-600",
};

function DocIcon({ type }: { type: string }) {
  const cls = `w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${DOC_ICON_COLORS[type] || DOC_ICON_COLORS.link}`;
  const iconProps = { size: 18 };
  const icon =
    type === "pdf" ? <FileText {...iconProps} /> :
    type === "docx" ? <FileText {...iconProps} /> :
    type === "pptx" ? <Presentation {...iconProps} /> :
    type === "xlsx" ? <FileSpreadsheet {...iconProps} /> :
    <Link2 {...iconProps} />;
  return <div className={cls}>{icon}</div>;
}

const RESOURCE_DOT: Record<string, string> = {
  dhcs: "#0F6E56",
  referral: "#854F0B",
  policy: "#185FA5",
};

const RESOURCE_SECTION_LABELS: Record<string, string> = {
  dhcs: "DHCS Best Practices",
  referral: "Community Referral Tools",
  policy: "ECM / CS Policy & Guidance",
};

const FUNDING_STATUS_STYLES: Record<string, string> = {
  open: "bg-green-50 text-green-700",
  rolling: "bg-blue-50 text-blue-700",
  closed: "bg-gray-100 text-gray-500",
};

type Tab = "docs" | "resources" | "funding" | "contact";

export default function PortalClient({
  project,
  resources,
  funding,
}: {
  project: Project;
  resources: Resource[];
  funding: FundingOpportunity[];
}) {
  const [tab, setTab] = useState<Tab>("docs");
  const [docFilter, setDocFilter] = useState("all");
  const [contactSent, setContactSent] = useState(false);
  const [form, setForm] = useState({ name: "", org: "", email: "", topic: "General question", message: "" });

  // Access gate
  const [unlocked, setUnlocked] = useState(!project.accessCode);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(false);

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-8 w-full max-w-sm shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#0A3D2E] flex items-center justify-center mb-4">
            <Shield size={22} className="text-white" />
          </div>
          <h1 className="text-lg font-medium text-gray-900 mb-1">Portal access</h1>
          <p className="text-sm text-gray-500 mb-6">Enter the access code provided by Facktor to view this project portal.</p>
          <input
            className={`w-full border rounded-lg px-3 py-2 text-sm mb-3 outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 ${codeError ? "border-red-400" : "border-gray-200"}`}
            placeholder="Access code"
            value={code}
            onChange={(e) => { setCode(e.target.value); setCodeError(false); }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                if (code === project.accessCode) setUnlocked(true);
                else setCodeError(true);
              }
            }}
          />
          {codeError && <p className="text-xs text-red-500 mb-3">Incorrect code. Contact Facktor if you need access.</p>}
          <button
            onClick={() => {
              if (code === project.accessCode) setUnlocked(true);
              else setCodeError(true);
            }}
            className="w-full bg-[#0A3D2E] text-white text-sm rounded-lg py-2.5 font-medium hover:bg-[#0F5C45] transition-colors"
          >
            Unlock portal
          </button>
        </div>
      </div>
    );
  }

  const filteredDocs = docFilter === "all"
    ? project.documents
    : project.documents.filter((d) => d.tag === docFilter);

  const groupedResources = {
    dhcs: resources.filter((r) => r.category === "dhcs"),
    referral: resources.filter((r) => r.category === "referral"),
    policy: resources.filter((r) => r.category === "policy"),
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "docs", label: "Document Library", icon: <Folder size={14} /> },
    { id: "resources", label: "Public Resources", icon: <BookOpen size={14} /> },
    { id: "funding", label: "Funding", icon: <Coins size={14} /> },
    { id: "contact", label: "Reach Out", icon: <MessageSquare size={14} /> },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      {/* Header */}
      <div className="bg-[#0A3D2E] text-white">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wider uppercase px-3 py-1 rounded-full mb-3">
            CalAIM Project Closeout
          </div>
          <h1 className="text-2xl font-medium mb-1">{project.name}</h1>
          <p className="text-white/60 text-sm">{project.program}</p>
          <div className="flex flex-wrap gap-5 mt-4">
            <div className="text-sm text-white/50">Client: <span className="text-white/85 font-medium">{project.clientOrg}</span></div>
            <div className="text-sm text-white/50">Closed: <span className="text-white/85 font-medium">{project.closedDate}</span></div>
            <div className="text-sm text-white/50">Lead: <span className="text-white/85 font-medium">{project.leadConsultant}</span></div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { val: project.documents.length, label: "Deliverables", icon: <FileText size={16} /> },
            { val: resources.length, label: "Resources", icon: <BookOpen size={16} /> },
            { val: funding.length, label: "Funding opps", icon: <Coins size={16} /> },
            project.stats.ecmLeadsServed
              ? { val: project.stats.ecmLeadsServed, label: "ECM leads", icon: <Users size={16} /> }
              : { val: project.stats.customValue || "—", label: project.stats.customLabel || "Notes", icon: <BarChart3 size={16} /> },
          ].map((s, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 text-center">
              <div className="text-2xl font-semibold text-gray-900">{s.val}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-5 gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-sm border-b-2 transition-colors -mb-px ${
                tab === t.id
                  ? "border-[#0A3D2E] text-[#0A3D2E] font-medium"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* DOCS TAB */}
        {tab === "docs" && (
          <div>
            <div className="flex gap-2 mb-4 flex-wrap">
              {["all", "memo", "guide", "training", "report"].map((f) => (
                <button
                  key={f}
                  onClick={() => setDocFilter(f)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    docFilter === f
                      ? "bg-[#0A3D2E] text-white border-[#0A3D2E]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {f === "all" ? "All" : f === "memo" ? "Memos" : f === "guide" ? "Program Guides" : f === "training" ? "Trainings" : "Reports"}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {filteredDocs.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">No documents in this category yet.</p>
              )}
              {filteredDocs.map((doc) => (
                <div key={doc.id} className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3">
                  <DocIcon type={doc.type} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-gray-900 truncate">{doc.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${TAG_COLORS[doc.tag]}`}>
                        {doc.tag === "guide" ? "Program Guide" : doc.tag.charAt(0).toUpperCase() + doc.tag.slice(1)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {doc.type.toUpperCase()} · {doc.size} · {doc.date}
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <a
                      href={doc.path}
                      target="_blank"
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-400 transition-colors"
                      title="Preview"
                    >
                      <Eye size={15} />
                    </a>
                    <a
                      href={doc.path}
                      download
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-400 transition-colors"
                      title="Download"
                    >
                      <Download size={15} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESOURCES TAB */}
        {tab === "resources" && (
          <div className="space-y-6">
            {(["dhcs", "referral", "policy"] as const).map((cat) => (
              <div key={cat}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                  {RESOURCE_SECTION_LABELS[cat]}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {groupedResources[cat].map((r, i) => (
                    <a
                      key={i}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-400 hover:shadow-sm transition-all block"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: RESOURCE_DOT[cat] }} />
                        <span className="text-sm font-medium text-gray-900">{r.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed mb-2">{r.desc}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <ExternalLink size={11} /> {new URL(r.url).hostname}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FUNDING TAB */}
        {tab === "funding" && (
          <div className="space-y-3">
            {funding.map((f) => (
              <div key={f.id} className="bg-white border border-gray-200 rounded-xl p-4">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <span className="text-sm font-medium text-gray-900">{f.name}</span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full flex-shrink-0 ${FUNDING_STATUS_STYLES[f.status]}`}>
                    {f.status.charAt(0).toUpperCase() + f.status.slice(1)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-1">{f.org}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{f.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Calendar size={12} />
                    {f.deadline}
                  </div>
                  {f.url && (
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs flex items-center gap-1 text-[#0A3D2E] hover:underline"
                    >
                      Learn more <ChevronRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CONTACT TAB */}
        {tab === "contact" && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#0A3D2E] flex items-center justify-center text-white font-semibold text-sm tracking-tight">
                fk
              </div>
              <div>
                <h3 className="text-base font-medium text-gray-900">Reach out to Facktor</h3>
                <p className="text-sm text-gray-500">Questions, continued support, or next steps</p>
              </div>
            </div>

            {contactSent ? (
              <div className="text-center py-8">
                <CheckCircle size={36} className="text-[#0F6E56] mx-auto mb-3" />
                <p className="text-sm font-medium text-gray-800">Message sent!</p>
                <p className="text-sm text-gray-500 mt-1">Facktor will follow up within 1–2 business days.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Name</label>
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E]"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Organization</label>
                    <input
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E]"
                      placeholder="Agency / health plan"
                      value={form.org}
                      onChange={(e) => setForm({ ...form, org: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E]"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Topic</label>
                    <select
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E] bg-white"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    >
                      <option>General question</option>
                      <option>ECM implementation support</option>
                      <option>Community Supports strategy</option>
                      <option>CalAIM compliance</option>
                      <option>Staff training & capacity</option>
                      <option>New engagement / RFP</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 block mb-1">Message</label>
                  <textarea
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E] resize-none"
                    rows={4}
                    placeholder="What can we help with?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button
                  onClick={() => setContactSent(true)}
                  className="w-full bg-[#0A3D2E] text-white text-sm rounded-lg py-2.5 font-medium hover:bg-[#0F5C45] transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={14} /> Send message
                </button>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Powered by <span className="font-medium text-gray-600">Facktor Consulting</span>
          </p>
          <p className="text-xs text-gray-400">{project.closedDate}</p>
        </div>
      </div>
    </div>
  );
}

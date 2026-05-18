"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { ProjectStatus } from "@/lib/types";

export default function NewProjectPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    clientOrg: "",
    program: "Enhanced Care Management & Community Supports",
    closedDate: "",
    leadConsultant: "Facktor Consulting",
    accessCode: "",
    contactEmail: "hello@facktor.com",
    status: "active" as ProjectStatus,
    ecmLeadsServed: "",
    csParticipants: "",
    customLabel: "",
    customValue: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.clientOrg) return alert("Name and client org are required.");
    setSaving(true);

    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        stats: {
          ecmLeadsServed: form.ecmLeadsServed ? Number(form.ecmLeadsServed) : undefined,
          csParticipants: form.csParticipants ? Number(form.csParticipants) : undefined,
          customLabel: form.customLabel,
          customValue: form.customValue,
        },
      }),
    });

    const data = await res.json();
    setSaving(false);
    if (data.slug) router.push(`/admin/projects/${data.slug}`);
  };

  const field = (label: string, key: keyof typeof form, opts?: { placeholder?: string; type?: string }) => (
    <div>
      <label className="text-xs text-gray-500 block mb-1">{label}</label>
      <input
        type={opts?.type || "text"}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 focus:border-[#0A3D2E] bg-white"
        placeholder={opts?.placeholder || ""}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </div>
  );

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin" className="text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">New project</h1>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Project details</h2>
          <div className="space-y-4">
            {field("Project name *", "name", { placeholder: "e.g. Riverside County — ECM Integration Initiative" })}
            {field("Client organization *", "clientOrg", { placeholder: "e.g. Riverside County DHS" })}
            {field("Program", "program", { placeholder: "e.g. Enhanced Care Management & Community Supports" })}
            <div className="grid grid-cols-2 gap-3">
              {field("Closed date", "closedDate", { placeholder: "e.g. May 2026" })}
              {field("Lead consultant", "leadConsultant")}
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Status</label>
              <select
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0A3D2E]/20 bg-white"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })}
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="expired">Expired</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Access & contact</h2>
          <div className="space-y-4">
            {field("Access code (leave blank for public)", "accessCode", { placeholder: "e.g. riverside2026" })}
            {field("Contact email (for Reach Out form)", "contactEmail", { type: "email" })}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h2 className="text-sm font-medium text-gray-700 mb-4">Stats (shown on portal header)</h2>
          <div className="grid grid-cols-2 gap-3">
            {field("ECM leads served", "ecmLeadsServed", { placeholder: "e.g. 3", type: "number" })}
            {field("CS participants", "csParticipants", { placeholder: "e.g. 240", type: "number" })}
            {field("Custom stat label", "customLabel", { placeholder: "e.g. Trainings delivered" })}
            {field("Custom stat value", "customValue", { placeholder: "e.g. 8" })}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/admin" className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:border-gray-400 transition-colors">
            Cancel
          </Link>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-6 py-2.5 text-sm bg-[#0A3D2E] text-white rounded-lg font-medium hover:bg-[#0F5C45] transition-colors disabled:opacity-50"
          >
            {saving ? "Creating…" : "Create project →"}
          </button>
        </div>
      </div>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, saveProject, slugify } from "@/lib/projects";
import { Project } from "@/lib/types";

export async function GET() {
  const projects = getAllProjects();
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug = slugify(body.name);

  const project: Project = {
    slug,
    name: body.name,
    clientOrg: body.clientOrg,
    program: body.program || "Enhanced Care Management & Community Supports",
    closedDate: body.closedDate || "",
    leadConsultant: body.leadConsultant || "Facktor Consulting",
    status: body.status || "active",
    accessCode: body.accessCode || undefined,
    contactEmail: body.contactEmail || "hello@facktor.com",
    documents: [],
    customResources: [],
    customFunding: [],
    stats: body.stats || {},
  };

  saveProject(project);
  return NextResponse.json({ slug });
}

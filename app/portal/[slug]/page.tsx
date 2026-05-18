import { notFound } from "next/navigation";
import { getProject } from "@/lib/projects";
import { GLOBAL_RESOURCES, GLOBAL_FUNDING } from "@/lib/globalContent";
import PortalClient from "@/components/portal/PortalClient";

export default async function PortalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const allResources = [...GLOBAL_RESOURCES, ...(project.customResources || [])];
  const allFunding = [...GLOBAL_FUNDING, ...(project.customFunding || [])];

  return (
    <PortalClient
      project={project}
      resources={allResources}
      funding={allFunding}
    />
  );
}

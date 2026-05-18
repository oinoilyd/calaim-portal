export type DocTag = "memo" | "guide" | "training" | "report" | "other";
export type DocType = "pdf" | "docx" | "pptx" | "xlsx" | "link";
export type FundingStatus = "open" | "rolling" | "closed";
export type ProjectStatus = "active" | "paused" | "expired";

export interface Document {
  id: string;
  name: string;
  type: DocType;
  tag: DocTag;
  date: string;
  size: string;
  path: string; // e.g. /uploads/riverside/filename.pdf
}

export interface Resource {
  name: string;
  desc: string;
  url: string;
  category: "dhcs" | "referral" | "policy";
}

export interface FundingOpportunity {
  id: string;
  name: string;
  org: string;
  status: FundingStatus;
  deadline: string;
  desc: string;
  url?: string;
}

export interface Project {
  slug: string;
  name: string;
  clientOrg: string;
  program: string;
  closedDate: string;
  leadConsultant: string;
  status: ProjectStatus;
  accessCode?: string; // simple password protection
  documents: Document[];
  customResources: Resource[];
  customFunding: FundingOpportunity[];
  stats: {
    ecmLeadsServed?: number;
    csParticipants?: number;
    customLabel?: string;
    customValue?: string;
  };
  contactEmail: string;
}

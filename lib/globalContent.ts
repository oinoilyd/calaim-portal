import { Resource, FundingOpportunity } from "./types";

export const GLOBAL_RESOURCES: Resource[] = [
  {
    name: "ECM Provider Manual",
    desc: "DHCS ECM benefit design, eligibility, and documentation standards",
    url: "https://www.dhcs.ca.gov/provgovpart/Pages/ECM.aspx",
    category: "dhcs",
  },
  {
    name: "Community Supports Guide",
    desc: "CS benefit definitions, billing codes, and lead entity requirements",
    url: "https://www.dhcs.ca.gov/provgovpart/Pages/Community-Supports.aspx",
    category: "dhcs",
  },
  {
    name: "CalAIM Policy FAQ",
    desc: "Managed care plan implementation Q&A from DHCS",
    url: "https://www.dhcs.ca.gov/calaim",
    category: "dhcs",
  },
  {
    name: "DHCS All Plan Letters",
    desc: "APL 22-027 and related managed care policy letters for ECM",
    url: "https://www.dhcs.ca.gov/formsandpubs/Pages/AllPlanLetters.aspx",
    category: "policy",
  },
  {
    name: "Housing Supports Framework",
    desc: "DHCS guidance on CS housing navigation & tenancy sustainment",
    url: "https://www.dhcs.ca.gov/provgovpart/Pages/Housing-and-Homelessness.aspx",
    category: "policy",
  },
  {
    name: "Community Health Worker Policy",
    desc: "Scope of practice and Medi-Cal reimbursement guidance for CHWs",
    url: "https://www.dhcs.ca.gov/provgovpart/Pages/CHW.aspx",
    category: "policy",
  },
  {
    name: "Trauma-Informed Care Toolkit",
    desc: "DHCS + CAPHC training resources for ECM lead entities",
    url: "https://www.dhcs.ca.gov/calaim",
    category: "policy",
  },
  {
    name: "findhelp (Aunt Bertha)",
    desc: "SDOH resource search — food, housing, benefits & more",
    url: "https://www.findhelp.org",
    category: "referral",
  },
  {
    name: "211 California",
    desc: "Health and human services helpline and resource database",
    url: "https://www.211ca.org",
    category: "referral",
  },
  {
    name: "BenefitsCal",
    desc: "State portal to apply for Medi-Cal, CalFresh, CalWORKs",
    url: "https://benefitscal.com",
    category: "referral",
  },
];

export const GLOBAL_FUNDING: FundingOpportunity[] = [
  {
    id: "calaim-ecm-grant",
    name: "CalAIM ECM Lead Entity Grant",
    org: "DHCS / MCMC",
    status: "open",
    deadline: "Jun 30, 2026",
    desc: "Funding for qualified organizations seeking lead entity designation and ECM program startup costs.",
    url: "https://www.dhcs.ca.gov/calaim",
  },
  {
    id: "hrsa-workforce",
    name: "HRSA Health Workforce Expansion",
    org: "Federal HRSA",
    status: "rolling",
    deadline: "Rolling",
    desc: "Supports CHW training, supervision, and community-based care coordination workforce development.",
    url: "https://www.hrsa.gov/grants",
  },
  {
    id: "cdss-housing",
    name: "CDSS Housing & Homelessness Innovation Grant",
    org: "CA Dept of Social Services",
    status: "open",
    deadline: "Jul 15, 2026",
    desc: "Funding for CS housing navigation and tenancy sustainment programs tied to Medi-Cal enrollees.",
    url: "https://www.cdss.ca.gov",
  },
  {
    id: "prop1-bh",
    name: "Prop 1 BH Infrastructure Funding",
    org: "DHCS / BHCIP",
    status: "rolling",
    deadline: "Rolling",
    desc: "Capital and operational grants for behavioral health facilities serving CalAIM-enrolled populations.",
    url: "https://www.dhcs.ca.gov/bhcip",
  },
  {
    id: "community-benefit",
    name: "Community Benefit CHNA Grant",
    org: "Local hospital partners",
    status: "rolling",
    deadline: "Varies",
    desc: "Many health systems have community benefit obligations aligned with ECM / SDOH priorities.",
  },
];

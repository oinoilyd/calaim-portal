import fs from "fs";
import path from "path";
import { Project } from "./types";

const DATA_DIR = path.join(process.cwd(), "data", "projects");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getAllProjects(): Project[] {
  ensureDir();
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json"));
  return files.map((f) => {
    const raw = fs.readFileSync(path.join(DATA_DIR, f), "utf-8");
    return JSON.parse(raw) as Project;
  });
}

export function getProject(slug: string): Project | null {
  ensureDir();
  const filePath = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Project;
}

export function saveProject(project: Project): void {
  ensureDir();
  const filePath = path.join(DATA_DIR, `${project.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(project, null, 2));
}

export function deleteProject(slug: string): void {
  ensureDir();
  const filePath = path.join(DATA_DIR, `${slug}.json`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

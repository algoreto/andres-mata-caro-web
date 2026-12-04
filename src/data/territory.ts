import { projects, type Project } from "./projects";

export const municipalityOf = (project: Project) => {
  const parts = project.location.split(", ");
  return parts.length > 1 ? parts[parts.length - 2] : parts[0];
};

/** Distinct municipalities with at least one project */
export const municipalities = [...new Set(projects.map(municipalityOf))];

// Add only client-approved entries. See CONTENT-REQUIREMENTS.md.
export type Project = { slug: string; title: string; sector: string; description: string; location?: string; scope: string; outcome?: string; image: string; alt: string };
export const projects: Project[] = [];

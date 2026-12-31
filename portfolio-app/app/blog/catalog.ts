// Only reviewed, original public field notes. No lead data or unverified client claims.
export const fieldNotes = [
  {
    slug: "problem-to-proof",
    title: "From problem to proof: a four-step AI-assisted workflow",
    description: "A practical four-step checklist for defining, designing, building and verifying an AI-assisted business system.",
    summary: "A checklist for defining the right problem, choosing a simple workflow, testing a prototype and proving what actually works.",
    category: "Applied AI",
    published: "2026-12-31",
    dateLabel: "31 December 2026",
  }
] as const;
export const fieldNote = fieldNotes[0];
export const fieldNoteHref = (slug: string) => "/blog/" + slug + "/";

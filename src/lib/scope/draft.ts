import type { ProjectTypeId } from "@/lib/scope/catalog";

export type ScopeDraft = {
  clientName: string;
  projectTitle: string;
  projectType: ProjectTypeId;
  overview: string;
  selected: string[];
  customDeliverable: string;
  weeks: number;
  payment: string;
  exclusionIds: string[];
  customExclusion: string;
  preparedBy: string;
};

export const STORAGE_KEY = "scope-builder-draft";

export const defaultDraft = (): ScopeDraft => ({
  clientName: "",
  projectTitle: "",
  projectType: "site",
  overview: "",
  selected: [],
  customDeliverable: "",
  weeks: 4,
  payment: "5050",
  exclusionIds: [
    "revisions",
    "content",
    "third-party",
    "support",
    "rankings",
  ],
  customExclusion: "",
  preparedBy: "Hayden Kelly",
});

function readStorage(): ScopeDraft {
  if (typeof window === "undefined") return defaultDraft();
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultDraft();
    return { ...defaultDraft(), ...(JSON.parse(raw) as ScopeDraft) };
  } catch {
    return defaultDraft();
  }
}

let snapshot = defaultDraft();
const listeners = new Set<() => void>();

export function subscribeDraft(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getDraftSnapshot() {
  return snapshot;
}

export function getDraftServerSnapshot() {
  return snapshot;
}

export function hydrateDraftFromStorage() {
  snapshot = readStorage();
  listeners.forEach((listener) => listener());
}

export function writeDraft(next: ScopeDraft) {
  snapshot = next;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode can throw. The in-memory snapshot still works.
  }
  listeners.forEach((listener) => listener());
}

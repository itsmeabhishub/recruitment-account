import { create } from "zustand";
import type { WorkMode, EmploymentType } from "@/data/jobs";

type SortKey = "Most Recent" | "Highest Salary" | "Alphabetical";

type JobFilterState = {
  query: string;
  location: string;
  workModes: WorkMode[];
  industry: string;
  employmentType: EmploymentType | null;
  minSalary: number;
  sort: SortKey;
  setQuery: (v: string) => void;
  setLocation: (v: string) => void;
  toggleWorkMode: (v: WorkMode) => void;
  setIndustry: (v: string) => void;
  setEmploymentType: (v: EmploymentType | null) => void;
  setMinSalary: (v: number) => void;
  setSort: (v: SortKey) => void;
  clear: () => void;
};

const initial = {
  query: "",
  location: "",
  workModes: [] as WorkMode[],
  industry: "All Industries",
  employmentType: "Full-time" as EmploymentType | null,
  minSalary: 150000,
  sort: "Most Recent" as SortKey,
};

export const useJobFilters = create<JobFilterState>((set) => ({
  ...initial,
  setQuery: (query) => set({ query }),
  setLocation: (location) => set({ location }),
  toggleWorkMode: (mode) =>
    set((s) => ({
      workModes: s.workModes.includes(mode) ? s.workModes.filter((m) => m !== mode) : [...s.workModes, mode],
    })),
  setIndustry: (industry) => set({ industry }),
  setEmploymentType: (employmentType) => set({ employmentType }),
  setMinSalary: (minSalary) => set({ minSalary }),
  setSort: (sort) => set({ sort }),
  clear: () => set(initial),
}));

export type { SortKey };

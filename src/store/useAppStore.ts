import { create } from "zustand";
import type { ProjectCategory } from "@/data";

type Page = "projects" | "capability-map" | "playground" | "life";
export type OperatingMode = "builder" | "libra";

function loadMode(): OperatingMode {
  try {
    const v = localStorage.getItem("operating-mode");
    if (v === "builder" || v === "libra") return v;
  } catch {}
  return "builder";
}

function saveMode(mode: OperatingMode) {
  try {
    localStorage.setItem("operating-mode", mode);
    document.documentElement.setAttribute("data-mode", mode);
  } catch {}
}

interface AppStore {
  operatingMode: OperatingMode;
  setOperatingMode: (mode: OperatingMode) => void;
  activePage: Page;
  setActivePage: (page: Page) => void;
  navigateToPage: (page: Page, options?: { projectId?: string; capabilityId?: string; contentItemId?: string }) => void;
  isAboutMeModalOpen: boolean;
  openAboutMeModal: () => void;
  closeAboutMeModal: () => void;
  isContactModalOpen: boolean;
  openContactModal: () => void;
  closeContactModal: () => void;
  isResumeModalOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
  selectedProjectId: string | null;
  selectProject: (id: string | null) => void;
  projectCategory: ProjectCategory | "all";
  setProjectCategory: (cat: ProjectCategory | "all") => void;
  capabilityMapSelectedId: string | null;
  selectCapability: (id: string | null) => void;
  playgroundSelectedId: string | null;
  selectPlaygroundItem: (id: string | null) => void;
  lifeSelectedId: string | null;
  selectLifeItem: (id: string | null) => void;
}

const initialMode = loadMode();
saveMode(initialMode);

export const useAppStore = create<AppStore>((set) => ({
  operatingMode: initialMode,
  setOperatingMode: (mode) => {
    saveMode(mode);
    set({ operatingMode: mode });
  },
  activePage: "projects",
  setActivePage: (page) => set({ activePage: page }),
  navigateToPage: (page, options) =>
    set({
      activePage: page,
      selectedProjectId: options?.projectId ?? null,
      capabilityMapSelectedId: options?.capabilityId ?? null,
      playgroundSelectedId: options?.contentItemId ?? null,
      lifeSelectedId: options?.contentItemId ?? null,
    }),
  isAboutMeModalOpen: false,
  openAboutMeModal: () => set({ isAboutMeModalOpen: true }),
  closeAboutMeModal: () => set({ isAboutMeModalOpen: false }),
  isContactModalOpen: false,
  openContactModal: () => set({ isContactModalOpen: true }),
  closeContactModal: () => set({ isContactModalOpen: false }),
  isResumeModalOpen: false,
  openResumeModal: () => set({ isResumeModalOpen: true }),
  closeResumeModal: () => set({ isResumeModalOpen: false }),
  selectedProjectId: null,
  selectProject: (id) => set({ selectedProjectId: id }),
  projectCategory: "all",
  setProjectCategory: (cat) => set({ projectCategory: cat, selectedProjectId: null }),
  capabilityMapSelectedId: null,
  selectCapability: (id) => set({ capabilityMapSelectedId: id }),
  playgroundSelectedId: null,
  selectPlaygroundItem: (id) => set({ playgroundSelectedId: id }),
  lifeSelectedId: null,
  selectLifeItem: (id) => set({ lifeSelectedId: id }),
}));

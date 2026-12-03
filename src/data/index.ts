export { profile } from "./profile";
export type { Profile } from "./profile";

export { projects, projectCategories, skillCategories } from "./projects";
export type { Project, ProjectCategory, ProjectCategoryDef, ProjectSkill, ProjectImages } from "./projects";

export {
  capabilities,
  capabilityCategoryLabels,
  capabilityCategoryOrder,
  getCapabilitiesByCategory,
  getCapabilityById,
} from "./capabilities";
export type {
  Capability,
  CapabilityCategory,
  CapabilityGrowthStep,
  CapabilityProjectLink,
  CapabilityPageLink,
} from "./capabilities";

export { playgroundItems } from "./playground";
export type { PlaygroundItem, ContentItemType } from "./playground";
export { getPlaygroundMedia } from "./playgroundMedia";
export type { PlaygroundMedia } from "./playgroundMedia";

export { beyondWorkItems, beyondWorkStats } from "./beyond-work";
export type { BeyondWorkItem } from "./beyond-work";

export { videos } from "./videos";
export type { Video } from "./videos";

export { htmlGames } from "./html";
export type { HtmlGame } from "./html";

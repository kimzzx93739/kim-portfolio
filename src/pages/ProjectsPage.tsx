import { useMemo } from "react";
import { projects } from "@/data";
import type { ProjectCategory } from "@/data";
import { useAppStore } from "@/store/useAppStore";
import CategoryFilter from "@/components/CategoryFilter";
import ProjectCardV2 from "@/components/ProjectCardV2";
import ProjectDetailPanel from "@/components/ProjectDetailPanel";

export default function ProjectsPage() {
  const category = useAppStore((s) => s.projectCategory);
  const setCategory = useAppStore((s) => s.setProjectCategory);
  const selectedId = useAppStore((s) => s.selectedProjectId);
  const selectProject = useAppStore((s) => s.selectProject);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    projects.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === "all") return projects;
    return projects.filter((p) => p.category === category);
  }, [category]);

  const selectedProject = useMemo(() => {
    if (!selectedId) return null;
    return projects.find((p) => p.id === selectedId) || null;
  }, [selectedId]);

  const handleCategoryChange = (cat: ProjectCategory | "all") => {
    setCategory(cat);
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-y-auto border-r border-border">
        <div className="p-6 lg:p-8">
          <header className="mb-6">
            <h2 className="text-xl font-semibold text-txt-primary mb-1">
              Projects
            </h2>
            <p className="text-xs text-txt-secondary">
              探索我的实习、项目、兼职和实践经历
            </p>
          </header>

          <div className="mb-5">
            <CategoryFilter
              active={category}
              onChange={handleCategoryChange}
              counts={counts}
            />
          </div>

          <div className="space-y-1">
            {filteredProjects.map((project) => (
              <ProjectCardV2
                key={project.id}
                project={project}
                selected={selectedId === project.id}
                onClick={() =>
                  selectProject(selectedId === project.id ? null : project.id)
                }
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xs text-txt-muted font-mono">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="w-[300px] flex-shrink-0 bg-bg-primary overflow-hidden hidden lg:block">
        <ProjectDetailPanel project={selectedProject} />
      </div>
    </div>
  );
}

import { Monitor, Award, Users } from "lucide-react";
import { skillCategories } from "@/data";

const iconMap: Record<string, typeof Monitor> = {
  Monitor,
  Award,
  Users,
};

export default function SkillsPage() {
  return (
    <div className="p-8 lg:p-12 max-w-5xl mx-auto">
      <header className="mb-10">
        <h2 className="text-2xl font-semibold text-txt-primary mb-2">
          {skillCategories.title}
        </h2>
        <p className="text-sm text-txt-secondary">
          {skillCategories.subtitle}
        </p>
        <div className="mt-4 h-px" style={{ backgroundImage: "linear-gradient(to right, rgba(var(--accent-rgb), 0.6), rgba(var(--accent-rgb), 0.2), transparent)" }} />
      </header>

      <div className="space-y-8">
        {skillCategories.categories.map((cat, i) => {
          const Icon = iconMap[cat.icon] || Monitor;
          return (
            <section
              key={cat.title}
              className={`animate-slide-up stagger-${i + 1}`}
              style={{ opacity: 0, animationFillMode: "forwards" }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-lg bg-bg-secondary border border-border">
                  <Icon size={16} className="accent-text" />
                </div>
                <h3 className="text-base font-semibold text-txt-primary">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="group relative px-3.5 py-1.5 rounded-lg text-sm bg-bg-secondary border border-border text-txt-secondary hover:accent-text hover:accent-border-30 hover:accent-bg-5 transition-all duration-200 cursor-default"
                  >
                    {item}
                    <span className="absolute inset-0 rounded-lg accent-bg-5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

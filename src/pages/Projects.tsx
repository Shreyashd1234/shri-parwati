import { useState } from "react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import ProjectCard from "@/components/shared/ProjectCard";
import { projects } from "@/data/projects";
import heroImg from "@/assets/hero-building.jpg";

type Filter = "all" | "residential" | "commercial" | "ongoing" | "completed" | "upcoming";

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
  { label: "Upcoming", value: "upcoming" },
];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = projects.filter(p => {
    if (filter === "all") return true;
    if (filter === "residential" || filter === "commercial") return p.type === filter;
    return p.status === filter;
  });

  return (
    <Layout>
      <SEOHead
        title="Projects | Residential & Commercial Projects in Belagavi - Shri Parvati Construction"
        description="Explore ongoing, completed, and upcoming residential and commercial projects by Shri Parvati Construction Co. in Belagavi, Karnataka. Premium apartments, complexes, and development projects."
      />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Our projects in Belagavi" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <ScrollReveal>
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Our Portfolio</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Our Projects</h1>
            <p className="text-primary-foreground/80 max-w-xl mx-auto">Residential and commercial developments built with quality and care across Belagavi.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 active:scale-[0.97] ${
                  filter === f.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"
                }`}
              >
                {f.label}
              </button>
            ))}
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.08}>
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">No projects found for this filter.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;

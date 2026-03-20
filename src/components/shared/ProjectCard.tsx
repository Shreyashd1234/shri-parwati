import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

const statusColors: Record<string, string> = {
  ongoing: "bg-accent text-accent-foreground",
  completed: "bg-primary text-primary-foreground",
  upcoming: "bg-gold-light text-charcoal",
};

const ProjectCard = ({ project }: { project: Project }) => (
  <Link to={`/projects/${project.slug}`} className="group block">
    <article className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={`${project.name} - ${project.type} project in ${project.location}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-2 text-xs text-slate-warm uppercase tracking-wider mb-2">
          <span>{project.type}</span>
          <span className="w-1 h-1 rounded-full bg-accent" />
          <span>{project.location}</span>
        </div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
          {project.name}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{project.summary}</p>
        <div className="mt-4 flex items-center text-sm font-medium text-accent">
          View Details
          <svg className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </div>
      </div>
    </article>
  </Link>
);

export default ProjectCard;

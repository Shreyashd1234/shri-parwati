import { useParams, Link } from "react-router-dom";
import { MapPin, CheckCircle, ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import ProjectCard from "@/components/shared/ProjectCard";
import InquiryForm from "@/components/shared/InquiryForm";
import { projects } from "@/data/projects";

const statusLabels: Record<string, string> = {
  ongoing: "Ongoing",
  completed: "Completed",
  upcoming: "Upcoming",
};

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-display font-bold text-foreground mb-4">Project Not Found</h1>
            <Link to="/projects" className="text-accent hover:underline">← Back to Projects</Link>
          </div>
        </div>
      </Layout>
    );
  }

  const related = projects.filter(p => p.id !== project.id).slice(0, 3);

  return (
    <Layout>
      <SEOHead
        title={`${project.name} | ${project.type === "residential" ? "Residential" : "Commercial"} Project in ${project.location} - Shri Parvati Construction`}
        description={project.summary}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <Link to="/projects" className="inline-flex items-center gap-2 text-primary-foreground/70 text-sm mb-6 hover:text-accent transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent text-accent-foreground">
                {statusLabels[project.status]}
              </span>
              <span className="text-primary-foreground/60 text-sm capitalize">{project.type}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-3">{project.name}</h1>
            <div className="flex items-center gap-2 text-primary-foreground/70">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{project.location}</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Gallery */}
              <ScrollReveal>
                <img src={project.image} alt={`${project.name} exterior view`} className="w-full rounded-lg shadow-lg aspect-video object-cover" loading="lazy" />
              </ScrollReveal>

              {/* Overview */}
              <ScrollReveal>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                {project.units && project.area && (
                  <div className="flex flex-wrap gap-6 mt-6">
                    <div className="bg-cream rounded-lg px-6 py-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Units</p>
                      <p className="text-lg font-semibold text-foreground">{project.units}</p>
                    </div>
                    <div className="bg-cream rounded-lg px-6 py-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Area Range</p>
                      <p className="text-lg font-semibold text-foreground">{project.area}</p>
                    </div>
                  </div>
                )}
              </ScrollReveal>

              {/* Highlights */}
              <ScrollReveal>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.highlights.map(h => (
                    <div key={h} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm text-foreground">{h}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Amenities */}
              <ScrollReveal>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Amenities</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.amenities.map(a => (
                    <div key={a} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-sm text-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Location */}
              <ScrollReveal>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">Location</h2>
                <div className="bg-muted rounded-lg overflow-hidden aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.3!2d74.5!3d15.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDUxJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title={`${project.name} location map`}
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ScrollReveal direction="right">
                  <div className="bg-card rounded-lg p-6 shadow-md border border-border">
                    <h3 className="text-lg font-display font-bold text-foreground mb-4">Enquire About This Project</h3>
                    <InquiryForm compact />
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="section-padding bg-cream">
          <div className="container mx-auto px-4">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-foreground">Related Projects</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.1}>
                  <ProjectCard project={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProjectDetails;

import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import heroImg from "@/assets/hero-building.jpg";

const services = [
  {
    title: "Residential Construction",
    desc: "From individual homes to multi-storey apartment complexes, we build residential spaces that prioritise comfort, natural light, and practical design. Every home we construct uses quality materials and follows modern construction standards.",
    iconPath: "M2 20h20M5 20V9l7-5 7 5v11M10 20v-4a2 2 0 014 0v4",
  },
  {
    title: "Commercial Building Development",
    desc: "We design and construct commercial spaces — retail showrooms, office buildings, and mixed-use complexes — that serve business needs while creating a professional, inviting environment for customers and employees.",
    iconPath: "M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v.01M12 14v.01M16 14v.01M8 18v.01M12 18v.01M16 18v.01",
  },
  {
    title: "Apartment Projects",
    desc: "Our apartment projects are built with families in mind. Spacious layouts, modern amenities, secure environments, and well-maintained common areas define every residential complex we develop.",
    iconPath: "M6 22V4a2 2 0 012-2h8a2 2 0 012 2v18M6 12H4a2 2 0 00-2 2v6a2 2 0 002 2h2M18 9h2a2 2 0 012 2v9a2 2 0 01-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
  },
  {
    title: "Redevelopment / Joint Development",
    desc: "If you own land in Belagavi and are looking for a reliable development partner, we offer transparent joint development agreements. We handle construction while you retain ownership benefits.",
    iconPath: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v4M12 16h.01",
  },
  {
    title: "Construction Planning & Execution",
    desc: "From initial site assessment to final handover, our team manages every aspect of the construction process. We ensure timely execution, quality control, and regular progress updates at every stage.",
    iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 14l2 2 4-4",
  },
  {
    title: "Property Consultation",
    desc: "Not sure where to invest or what to build? Our team offers honest, locally-informed consultation to help you make the right real estate decisions in Belagavi's growing market.",
    iconPath: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2zM8 10h.01M12 10h.01M16 10h.01",
  },
];

const Services = () => (
  <Layout>
    <SEOHead
      title="Services | Construction & Real Estate Services in Belagavi - Shri Parvati Construction"
      description="Explore our construction services — residential building, commercial development, apartment projects, joint development, and property consultation in Belagavi, Karnataka."
    />

    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Construction services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal>
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.25em] mb-4">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Our Services</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-[0.95rem] leading-relaxed">Comprehensive construction and real estate services for Belagavi and surrounding areas.</p>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding-lg">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="space-y-8">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={0} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="group bg-card rounded-xl p-8 md:p-10 border border-border/60 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] transition-all duration-500 flex flex-col md:flex-row items-start gap-6 md:gap-8">
                <div className="w-14 h-14 rounded-lg bg-accent/8 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent/12 transition-colors duration-500">
                  <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.iconPath} />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-3 tracking-tight">{s.title}</h2>
                  <p className="text-[0.9rem] text-muted-foreground leading-[1.75]">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-primary text-center">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Ready to Start Your Project?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">Get in touch with our team for a free consultation.</p>
          <Link to="/contact" className="bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
            Contact Us
          </Link>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default Services;

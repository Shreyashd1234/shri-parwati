import { Link } from "react-router-dom";
import { Home, Store, Building2, Users, HardHat, Briefcase } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import heroImg from "@/assets/hero-building.jpg";

const services = [
  {
    icon: Home,
    title: "Residential Construction",
    desc: "From individual homes to multi-storey apartment complexes, we build residential spaces that prioritise comfort, natural light, and practical design. Every home we construct uses quality materials and follows modern construction standards.",
  },
  {
    icon: Store,
    title: "Commercial Building Development",
    desc: "We design and construct commercial spaces — retail showrooms, office buildings, and mixed-use complexes — that serve business needs while creating a professional, inviting environment for customers and employees.",
  },
  {
    icon: Building2,
    title: "Apartment Projects",
    desc: "Our apartment projects are built with families in mind. Spacious layouts, modern amenities, secure environments, and well-maintained common areas define every residential complex we develop.",
  },
  {
    icon: Users,
    title: "Redevelopment / Joint Development",
    desc: "If you own land in Belagavi and are looking for a reliable development partner, we offer transparent joint development agreements. We handle construction while you retain ownership benefits.",
  },
  {
    icon: HardHat,
    title: "Construction Planning & Execution",
    desc: "From initial site assessment to final handover, our team manages every aspect of the construction process. We ensure timely execution, quality control, and regular progress updates at every stage.",
  },
  {
    icon: Briefcase,
    title: "Property Consultation",
    desc: "Not sure where to invest or what to build? Our team offers honest, locally-informed consultation to help you make the right real estate decisions in Belagavi's growing market.",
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
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Our Services</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">Comprehensive construction and real estate services for Belagavi and surrounding areas.</p>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="space-y-12">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={0} direction={i % 2 === 0 ? "left" : "right"}>
              <div className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-500 flex flex-col md:flex-row items-start gap-6">
                <div className="bg-cream p-4 rounded-lg shrink-0">
                  <s.icon className="w-8 h-8 text-accent" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-3">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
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

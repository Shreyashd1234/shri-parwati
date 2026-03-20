import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import heroImg from "@/assets/hero-building.jpg";
import serviceResidential from "@/assets/service-residential.jpg";
import serviceCommercial from "@/assets/service-commercial.jpg";
import serviceApartments from "@/assets/service-apartments.jpg";
import serviceJointDev from "@/assets/service-joint-dev.jpg";
import servicePlanning from "@/assets/service-planning.jpg";
import serviceConsultation from "@/assets/service-consultation.jpg";

const services = [
  {
    title: "Residential Construction",
    desc: "From individual homes to multi-storey apartment complexes, we build residential spaces that prioritise comfort, natural light, and practical design. Every home we construct uses quality materials and follows modern construction standards.",
    image: serviceResidential,
    alt: "Modern residential home built by Shri Parvati Construction in Belagavi",
  },
  {
    title: "Commercial Building Development",
    desc: "We design and construct commercial spaces — retail showrooms, office buildings, and mixed-use complexes — that serve business needs while creating a professional, inviting environment for customers and employees.",
    image: serviceCommercial,
    alt: "Commercial building development project in Belagavi",
  },
  {
    title: "Apartment Projects",
    desc: "Our apartment projects are built with families in mind. Spacious layouts, modern amenities, secure environments, and well-maintained common areas define every residential complex we develop.",
    image: serviceApartments,
    alt: "Multi-storey apartment complex by Shri Parvati Construction",
  },
  {
    title: "Redevelopment / Joint Development",
    desc: "If you own land in Belagavi and are looking for a reliable development partner, we offer transparent joint development agreements. We handle construction while you retain ownership benefits.",
    image: serviceJointDev,
    alt: "Land development and joint venture construction site",
  },
  {
    title: "Construction Planning & Execution",
    desc: "From initial site assessment to final handover, our team manages every aspect of the construction process. We ensure timely execution, quality control, and regular progress updates at every stage.",
    image: servicePlanning,
    alt: "Construction planning and execution at an active building site",
  },
  {
    title: "Property Consultation",
    desc: "Not sure where to invest or what to build? Our team offers honest, locally-informed consultation to help you make the right real estate decisions in Belagavi's growing market.",
    image: serviceConsultation,
    alt: "Property consultation meeting with blueprints and documents",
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
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="space-y-16">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={0} direction={i % 2 === 0 ? "left" : "right"}>
              <div className={`group flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-stretch gap-0 bg-card rounded-xl overflow-hidden border border-border/60 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-shadow duration-500`}>
                <div className="md:w-[45%] shrink-0 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    className="w-full h-56 md:h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                  <h2 className="text-xl md:text-2xl font-display font-bold text-foreground mb-4 tracking-tight">{s.title}</h2>
                  <p className="text-[0.9rem] text-muted-foreground leading-[1.8]">{s.desc}</p>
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

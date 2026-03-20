import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, Shield, Gem, Building2, MapPin, Handshake, Star, Phone, Mail } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import ProjectCard from "@/components/shared/ProjectCard";
import TestimonialCard from "@/components/shared/TestimonialCard";
import InquiryForm from "@/components/shared/InquiryForm";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import heroImg from "@/assets/hero-building.jpg";
import aboutImg from "@/assets/about-office.jpg";
import serviceResidential from "@/assets/service-residential.jpg";
import serviceCommercial from "@/assets/service-commercial.jpg";
import serviceApartments from "@/assets/service-apartments.jpg";
import serviceJointDev from "@/assets/service-joint-dev.jpg";
import servicePlanning from "@/assets/service-planning.jpg";
import serviceConsultation from "@/assets/service-consultation.jpg";

const trustPoints = [
  { icon: Shield, label: "Trusted Local Builder" },
  { icon: Gem, label: "Quality Construction" },
  { icon: Building2, label: "Residential & Commercial" },
  { icon: MapPin, label: "Belagavi Expertise" },
  { icon: Handshake, label: "Transparent Process" },
];

const whyUs = [
  { title: "Quality Materials", desc: "Every project uses tested, certified materials sourced from trusted suppliers — built to stand the test of time.", iconPath: "M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" },
  { title: "Structured Planning", desc: "Clear timelines, defined milestones, and a disciplined process from foundation to finishing.", iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M9 14l2 2 4-4" },
  { title: "Honest Dealings", desc: "Transparent communication at every stage — no hidden costs, no surprises, just straightforward service.", iconPath: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" },
  { title: "On-Time Delivery", desc: "We respect your timelines. Disciplined scheduling and proactive management keep projects on track.", iconPath: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2" },
  { title: "Local Trust", desc: "A growing reputation in Belagavi built on genuine service, quality work, and word-of-mouth referrals.", iconPath: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
  { title: "Practical Design", desc: "Layouts designed for real living — natural ventilation, efficient space use, and everyday comfort.", iconPath: "M2 20h20M5 20V9l7-5 7 5v11M10 20v-4a2 2 0 014 0v4" },
];

const services = [
  { image: serviceResidential, title: "Residential Construction", desc: "Custom homes and apartments built with quality and care.", alt: "Residential construction in Belagavi" },
  { image: serviceCommercial, title: "Commercial Development", desc: "Retail, office, and mixed-use commercial spaces.", alt: "Commercial building development" },
  { image: serviceApartments, title: "Apartment Projects", desc: "Multi-storey residential projects with modern amenities.", alt: "Apartment complex project" },
  { image: serviceJointDev, title: "Joint Development", desc: "Partnership opportunities for landowners seeking development.", alt: "Joint development construction site" },
  { image: servicePlanning, title: "Construction Execution", desc: "End-to-end project planning and construction management.", alt: "Construction planning and execution" },
  { image: serviceConsultation, title: "Property Consultation", desc: "Expert guidance on real estate investment and development.", alt: "Property consultation meeting" },
];

const process = [
  { step: "01", title: "Consultation", desc: "Understanding your requirements and vision" },
  { step: "02", title: "Planning", desc: "Site analysis, budgeting, and feasibility study" },
  { step: "03", title: "Design & Approval", desc: "Architectural design and regulatory approvals" },
  { step: "04", title: "Construction", desc: "Quality construction with regular updates" },
  { step: "05", title: "Handover", desc: "Final inspection and keys to your new space" },
];

const Index = () => (
  <Layout>
    <SEOHead
      title="Shri Parvati Construction Co. | Trusted Builders in Belagavi, Karnataka"
      description="Shri Parvati Construction Co. — trusted real estate builders in Belagavi, Karnataka. Premium residential and commercial construction projects with quality materials and transparent service. Rated 4.7/5."
    />

    {/* JSON-LD */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ConstructionCompany",
      name: "Shri Parvati Construction Co.",
      image: heroImg,
      address: { "@type": "PostalAddress", streetAddress: "2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep", addressLocality: "Belagavi", addressRegion: "Karnataka", postalCode: "590001", addressCountry: "IN" },
      telephone: "+917411862552",
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "15" },
    })}} />

    {/* Hero */}
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Premium residential project by Shri Parvati Construction in Belagavi" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">Real Estate Builders in Belagavi</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-[1.1] mb-6">
            Building Trust, Homes, and Better Spaces in Belagavi
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            Shri Parvati Construction Co. delivers thoughtfully designed residential and commercial spaces with quality construction and local expertise.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
              View Projects
            </Link>
            <Link to="/contact" className="border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-md font-semibold text-sm hover:bg-primary-foreground/10 active:scale-[0.97] transition-all">
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-primary-foreground/60 animate-bounce" />
      </motion.div>
    </section>

    {/* Trust Bar */}
    <section className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {trustPoints.map((tp, i) => (
            <ScrollReveal key={tp.label} delay={i * 0.08} className="flex items-center gap-3">
              <tp.icon className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-foreground">{tp.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <img src={aboutImg} alt="Shri Parvati Construction office in Belagavi" className="rounded-lg shadow-lg w-full aspect-[4/3] object-cover" loading="lazy" />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">About Us</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-6">
              A Trusted Name in Belagavi's Real Estate
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Based in the heart of Khade Bazaar, Belagavi, Shri Parvati Construction Co. has built a strong reputation for quality construction and genuine service. We specialise in residential and commercial projects that combine thoughtful design with reliable execution.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our focus on transparency, quality materials, and customer satisfaction has earned us the trust of families and investors across the region. Rated 4.7 out of 5 by our clients.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:gap-3 transition-all">
              Learn More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Featured Projects */}
    <section className="section-padding-lg bg-cream">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Our Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Featured Projects</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Thoughtfully designed residential and commercial spaces built with quality and care in Belagavi.</p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.1}>
              <ProjectCard project={p} />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-12">
          <Link to="/projects" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-125 active:scale-[0.97] transition-all">
            View All Projects
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="section-padding-lg bg-cream">
      <div className="container mx-auto px-4 max-w-6xl">
        <ScrollReveal className="text-center mb-16">
          <p className="text-accent text-xs font-semibold uppercase tracking-[0.25em] mb-4">Why Clients Trust Us</p>
          <h2 className="text-3xl md:text-[2.75rem] font-display font-bold text-foreground leading-[1.15] tracking-tight">
            Built on Quality.<br className="hidden md:block" /> Grounded in Trust.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-[0.95rem] leading-relaxed">
            What sets us apart is not just what we build — it's how we build it.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {whyUs.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className="group bg-card rounded-xl p-8 border border-border/60 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08),0_1px_4px_rgba(0,0,0,0.04)] transition-all duration-500 h-full flex flex-col">
                <div className="w-12 h-12 rounded-lg bg-accent/8 border border-accent/15 flex items-center justify-center mb-6 group-hover:bg-accent/12 transition-colors duration-500">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.iconPath} />
                  </svg>
                </div>
                <h3 className="text-[1.05rem] font-semibold text-foreground mb-2.5 tracking-tight">{item.title}</h3>
                <p className="text-[0.85rem] text-muted-foreground leading-[1.7] flex-1">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="section-padding-lg bg-primary">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">Our Services</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.08}>
              <div className="group rounded-xl overflow-hidden border border-primary-foreground/10 hover:border-primary-foreground/20 transition-all duration-500">
                <div className="overflow-hidden h-48">
                  <img src={s.image} alt={s.alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-primary-foreground/70 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-12">
          <Link to="/services" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
            Explore All Services
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Client Reviews</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">What Our Clients Say</h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < 5 ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">4.7/5 from Google Reviews</span>
          </div>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.1}>
              <TestimonialCard testimonial={t} />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-10">
          <Link to="/testimonials" className="text-accent font-semibold text-sm hover:underline">View All Reviews →</Link>
        </ScrollReveal>
      </div>
    </section>

    {/* Process */}
    <section className="section-padding bg-cream">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Our Approach</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">How We Work</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-5 gap-8">
          {process.map((p, i) => (
            <ScrollReveal key={p.step} delay={i * 0.1} className="text-center">
              <div className="text-3xl font-display font-bold text-accent mb-3">{p.step}</div>
              <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Local Presence */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Visit Us</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-6">
              Located in the Heart of Belagavi
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Office Address</p>
                  <p className="text-sm text-muted-foreground">2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep, Belagavi, Karnataka 590001</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Call Us</p>
                  <a href="tel:+917411862552" className="text-sm text-accent hover:underline">+91 74118 62552</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href="mailto:info@shriparvati.com" className="text-sm text-accent hover:underline">info@shriparvati.com</a>
                </div>
              </div>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
              Get Directions
            </Link>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="bg-muted rounded-lg overflow-hidden aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.3!2d74.5!3d15.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDUxJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shri Parvati Construction office location in Khade Bazaar, Belagavi"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* CTA / Lead Form */}
    <section className="section-padding-lg bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Get In Touch</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground leading-tight mb-6">
              Looking for a Trusted Builder in Belagavi?
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Whether you're planning to buy a home, invest in property, or explore joint development opportunities — we'd love to hear from you. Fill in the form and our team will get back to you promptly.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
              <Star className="w-4 h-4 fill-accent text-accent" />
              Rated 4.7/5 by our clients on Google
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="bg-card rounded-lg p-6 md:p-8">
              <InquiryForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* FAQ for SEO */}
    <section className="section-padding bg-cream">
      <div className="container mx-auto px-4 max-w-3xl">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-foreground">Frequently Asked Questions</h2>
        </ScrollReveal>
        {[
          { q: "Where is Shri Parvati Construction Co. located?", a: "Our office is located at 2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep, Belagavi, Karnataka 590001." },
          { q: "What types of projects does Shri Parvati Construction build?", a: "We specialise in residential apartments, commercial complexes, and joint development projects across Belagavi." },
          { q: "How can I enquire about a project?", a: "You can call us at +91 74118 62552, visit our office, or fill in the inquiry form on our website." },
          { q: "Do you offer joint development for landowners?", a: "Yes, we work with landowners on joint development partnerships. Contact us for a consultation." },
        ].map((faq, i) => (
          <ScrollReveal key={i} delay={i * 0.08}>
            <details className="group border-b border-border py-5">
              <summary className="cursor-pointer font-semibold text-foreground flex items-center justify-between">
                {faq.q}
                <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{faq.a}</p>
            </details>
          </ScrollReveal>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Where is Shri Parvati Construction Co. located?", acceptedAnswer: { "@type": "Answer", text: "Our office is located at 2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep, Belagavi, Karnataka 590001." }},
          { "@type": "Question", name: "What types of projects does Shri Parvati Construction build?", acceptedAnswer: { "@type": "Answer", text: "We specialise in residential apartments, commercial complexes, and joint development projects across Belagavi." }},
        ],
      })}} />
    </section>
  </Layout>
);

export default Index;

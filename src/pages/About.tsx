import { Link } from "react-router-dom";
import { Target, Eye, CheckCircle, MapPin, Users, Award } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import aboutImg from "@/assets/about-office.jpg";
import heroImg from "@/assets/hero-building.jpg";

const values = [
  { icon: CheckCircle, title: "Quality First", desc: "We never compromise on materials or workmanship, ensuring every structure stands the test of time." },
  { icon: Users, title: "Client Focused", desc: "Every project begins with understanding our client's needs and ends with their satisfaction." },
  { icon: MapPin, title: "Local Expertise", desc: "Deep understanding of Belagavi's real estate landscape, regulations, and market dynamics." },
  { icon: Award, title: "Honest Dealings", desc: "Transparent pricing, clear communication, and no hidden costs — ever." },
];

const About = () => (
  <Layout>
    <SEOHead
      title="About Us | Shri Parvati Construction Co. - Builders in Belagavi"
      description="Learn about Shri Parvati Construction Co., a trusted construction company in Belagavi, Karnataka. Quality residential and commercial builders with local expertise and transparent service."
    />

    {/* Hero Banner */}
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Shri Parvati Construction projects" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal>
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Our Story</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">Building trust and quality spaces for families and businesses in Belagavi.</p>
        </ScrollReveal>
      </div>
    </section>

    {/* Introduction */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <img src={aboutImg} alt="Our office in Khade Bazaar, Belagavi" className="rounded-lg shadow-lg w-full aspect-[4/3] object-cover" loading="lazy" />
          </ScrollReveal>
          <ScrollReveal direction="right">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-6">
              A Construction Company Built on Trust
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Shri Parvati Construction Co., based in Khade Bazaar, Belagavi, is a real estate builder and construction company focused on delivering quality residential and commercial projects. We take pride in our transparent approach, quality construction, and deep understanding of the local market.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our team brings together experienced professionals who share a commitment to building spaces that families and businesses can truly call their own. Every project we undertake is a reflection of our values — honesty, quality, and practical design.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a 4.7/5 rating from our clients on Google, we continue to earn the trust of Belagavi's home buyers and investors through genuine service and consistent quality.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Vision & Mission */}
    <section className="section-padding bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <div className="bg-card rounded-lg p-8 shadow-sm h-full">
              <Eye className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted construction company in Belagavi, known for building spaces that enhance the quality of life for families and create lasting value for investors.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div className="bg-card rounded-lg p-8 shadow-sm h-full">
              <Target className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver quality construction with transparent communication, practical design, and honest service. We aim to make the home-buying and investment journey stress-free for every client.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Why Clients Trust Us</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1} className="text-center">
              <div className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-500 h-full">
                <v.icon className="w-10 h-10 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-primary text-center">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Explore Our Projects</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">See the residential and commercial spaces we've built across Belagavi.</p>
          <Link to="/projects" className="bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
            View Projects
          </Link>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default About;

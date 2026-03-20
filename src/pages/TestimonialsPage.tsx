import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import TestimonialCard from "@/components/shared/TestimonialCard";
import { testimonials } from "@/data/testimonials";

const TestimonialsPage = () => (
  <Layout>
    <SEOHead
      title="Testimonials | Client Reviews - Shri Parvati Construction Co., Belagavi"
      description="Read what our clients say about Shri Parvati Construction Co. Rated 4.7/5 on Google. Genuine reviews from home buyers and investors in Belagavi, Karnataka."
    />

    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary">
      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal>
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Client Reviews</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">What Our Clients Say</h1>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm text-primary-foreground/80">4.7/5 from 15 Google Reviews</span>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.08}>
              <TestimonialCard testimonial={t} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-cream text-center">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">Join Our Satisfied Clients</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Start your journey with a builder you can trust.</p>
          <Link to="/contact" className="bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all">
            Get in Touch
          </Link>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default TestimonialsPage;

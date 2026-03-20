import { Phone, MapPin, Mail, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/shared/SEOHead";
import ScrollReveal from "@/components/shared/ScrollReveal";
import InquiryForm from "@/components/shared/InquiryForm";

const contactInfo = [
  { icon: Phone, title: "Phone", value: "+91 74118 62552", href: "tel:+917411862552" },
  { icon: Mail, title: "Email", value: "info@shriparvati.com", href: "mailto:info@shriparvati.com" },
  { icon: MapPin, title: "Office", value: "2884/1A/1, First Floor, Khade Bazaar, Opp. Mangaldeep, Belagavi, Karnataka 590001" },
  { icon: Clock, title: "Office Hours", value: "Mon – Sat: 10:00 AM – 7:00 PM" },
];

const Contact = () => (
  <Layout>
    <SEOHead
      title="Contact Us | Shri Parvati Construction Co. - Builders in Belagavi"
      description="Get in touch with Shri Parvati Construction Co. for residential and commercial construction inquiries in Belagavi. Call +91 74118 62552 or visit our office at Khade Bazaar."
    />

    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary">
      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal>
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">Contact Us</h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">We'd love to hear from you. Reach out for project inquiries, consultations, or any questions.</p>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <ScrollReveal>
              <h2 className="text-2xl font-display font-bold text-foreground mb-8">Reach Us</h2>
            </ScrollReveal>
            <div className="space-y-6 mb-8">
              {contactInfo.map((c, i) => (
                <ScrollReveal key={c.title} delay={i * 0.08}>
                  <div className="flex gap-4">
                    <div className="bg-cream p-3 rounded-lg shrink-0">
                      <c.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{c.title}</p>
                      {c.href ? (
                        <a href={c.href} className="text-sm text-accent hover:underline">{c.value}</a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{c.value}</p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal>
              <a
                href="https://wa.me/917411862552?text=Hello%2C%20I%20am%20interested%20in%20your%20construction%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-md font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                Chat on WhatsApp
              </a>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal className="mt-8">
              <div className="bg-muted rounded-lg overflow-hidden aspect-video">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.3!2d74.5!3d15.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDUxJzAwLjAiTiA3NMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Shri Parvati Construction office location"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Form */}
          <ScrollReveal direction="right">
            <div className="bg-card rounded-lg p-6 md:p-8 shadow-md border border-border">
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground mb-6">Fill in the form below and we'll get back to you as soon as possible.</p>
              <InquiryForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;

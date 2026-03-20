import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-500">
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < testimonial.rating ? "fill-accent text-accent" : "text-border"}`}
        />
      ))}
    </div>
    <blockquote className="text-foreground leading-relaxed mb-6 italic">
      "{testimonial.text}"
    </blockquote>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
        {testimonial.name.split(" ").map(n => n[0]).join("")}
      </div>
      <div>
        <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
        {testimonial.project && (
          <p className="text-xs text-muted-foreground">{testimonial.project}</p>
        )}
      </div>
    </div>
  </div>
);

export default TestimonialCard;

import { useState } from "react";
import { toast } from "sonner";

interface InquiryFormProps {
  compact?: boolean;
}

const InquiryForm = ({ compact }: InquiryFormProps) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", requirement: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success("Thank you! We'll get back to you shortly.");
      setForm({ name: "", phone: "", email: "", requirement: "", message: "" });
      setLoading(false);
    }, 800);
  };

  const inputClass = "w-full px-4 py-3 rounded-md bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid md:grid-cols-2 gap-4"}>
        <input type="text" placeholder="Your Name *" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className={inputClass} required maxLength={100} />
        <input type="tel" placeholder="Phone Number *" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className={inputClass} required maxLength={15} />
      </div>
      <input type="email" placeholder="Email Address" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className={inputClass} maxLength={255} />
      <select value={form.requirement} onChange={e => setForm(p => ({ ...p, requirement: e.target.value }))} className={inputClass}>
        <option value="">Select Requirement</option>
        <option value="residential">Residential Property</option>
        <option value="commercial">Commercial Property</option>
        <option value="investment">Investment Opportunity</option>
        <option value="joint-development">Joint Development</option>
        <option value="consultation">Consultation</option>
        <option value="other">Other</option>
      </select>
      <textarea placeholder="Your Message" value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} className={`${inputClass} min-h-[100px] resize-none`} maxLength={1000} />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent text-accent-foreground py-3 px-6 rounded-md font-semibold text-sm tracking-wide hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Request a Callback"}
      </button>
    </form>
  );
};

export default InquiryForm;

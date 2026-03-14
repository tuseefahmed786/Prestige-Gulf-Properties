import { useState } from 'react';
import Seo from '../components/Seo';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  contactMethod: 'Phone',
  purpose: 'Investment',
  budget: 'AED 1M - AED 3M',
  location: 'Dubai Marina',
  message: '',
};

function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Seo
        title="Contact & Callback"
        description="Request a premium property callback from Prestige Gulf Properties. UAE and international buyers welcome."
        path="/contact"
      />

      <section className="bg-mesh-light py-16">
        <div className="luxury-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-3xl bg-brand-ink p-10 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Lead Concierge</p>
            <h1 className="mt-4 font-display text-5xl leading-tight">Contact / Callback</h1>
            <p className="mt-5 text-white/75">
              Speak with a specialist advisor for off-plan opportunities, ready properties, and portfolio-based
              investment strategies in Dubai.
            </p>

            <div className="mt-10 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 text-sm">
              <p>UAE & International buyers welcome</p>
              <p>Response within 1 business hour</p>
              <a
                href="#lead-form"
                className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand-ink transition hover:bg-[#d7ba92]"
              >
                Open Contact Form
              </a>
            </div>
          </article>

          <form id="lead-form" onSubmit={submitForm} className="card-glass grid gap-4 p-8 sm:grid-cols-2">
            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate sm:col-span-2">
              Full Name
              <input required value={form.fullName} onChange={updateField('fullName')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Email
              <input type="email" required value={form.email} onChange={updateField('email')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Phone
              <input required value={form.phone} onChange={updateField('phone')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Preferred contact method
              <select value={form.contactMethod} onChange={updateField('contactMethod')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm">
                <option>Phone</option>
                <option>Email</option>
                <option>WhatsApp</option>
              </select>
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Purpose of purchase
              <select value={form.purpose} onChange={updateField('purpose')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm">
                <option>Investment</option>
                <option>End-Use Residence</option>
                <option>Holiday Home</option>
              </select>
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Budget range
              <select value={form.budget} onChange={updateField('budget')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm">
                <option>AED 500K - AED 1M</option>
                <option>AED 1M - AED 3M</option>
                <option>AED 3M - AED 7M</option>
                <option>AED 7M+</option>
              </select>
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Preferred location
              <select value={form.location} onChange={updateField('location')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm">
                <option>Dubai Marina</option>
                <option>Downtown Dubai</option>
                <option>Palm Jumeirah</option>
                <option>Business Bay</option>
                <option>Dubai Hills Estate</option>
              </select>
            </label>

            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate sm:col-span-2">
              Message
              <textarea
                rows={5}
                value={form.message}
                onChange={updateField('message')}
                className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm"
                placeholder="Tell us your goals, timeline, and preferred property type."
              />
            </label>

            <button type="submit" className="btn-primary sm:col-span-2">
              Request Callback
            </button>

            {submitted && (
              <p className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700 sm:col-span-2">
                Thank you. An advisor will contact you within 1 business hour.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

export default ContactPage;

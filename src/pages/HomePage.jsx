import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DevelopmentCard from '../components/DevelopmentCard';
import PropertyCard from '../components/PropertyCard';
import Seo from '../components/Seo';
import { developments, properties } from '../data/properties';

const statItems = [
  { value: '500+', label: 'Properties Sold' },
  { value: '15+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' }
];

function HomePage() {
  const [typeFilter, setTypeFilter] = useState('All');
  const [bedFilter, setBedFilter] = useState('All');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const typeMatch = typeFilter === 'All' || property.type === typeFilter;
      const bedMatch = bedFilter === 'All' || String(property.bedrooms) === bedFilter;
      return typeMatch && bedMatch;
    });
  }, [typeFilter, bedFilter]);

  return (
    <>
      <Seo
        title="Premium Properties UAE"
        description="Discover luxury apartments, penthouses, and investment properties in Dubai with Prestige Gulf Properties."
        path="/"
        image={properties[0].images[0]}
      />

      <section className="relative overflow-hidden bg-mesh-light pb-16 pt-20 sm:pt-24">
        <div className="absolute -right-28 top-16 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="luxury-container grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-gold">Dubai Luxury Brokerage</p>
            <h1 className="font-display text-4xl leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
              Premium Properties UAE
            </h1>
            <p className="max-w-xl text-base text-brand-slate/85 sm:text-lg">
              Discover luxury properties across the UAE. Explore iconic residences, investment-led communities,
              and trophy penthouses curated for discerning buyers.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-brand-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate">
                Investor Focused
              </span>
              <span className="rounded-full border border-brand-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate">
                Luxury Residences
              </span>
              <span className="rounded-full border border-brand-ink/10 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate">
                Dubai Prime Areas
              </span>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <a href="#property-listings" className="btn-primary w-full sm:w-auto">
                Start your property search
              </a>
              <a href="#popular-buildings" className="btn-secondary w-full sm:w-auto">
                Browse properties
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="card-glass relative overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1600&q=80"
              alt="Dubai luxury residence"
              className="h-72 w-full object-cover sm:h-[29rem]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-brand-ink/75 p-4 text-white backdrop-blur sm:inset-x-6 sm:bottom-6 sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold sm:text-xs">Market Focus</p>
              <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">Prime Dubai assets with investor-grade upside</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="luxury-container -mt-8 grid gap-4 pb-20 sm:grid-cols-3">
        {statItems.map((item, idx) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.12 }}
            className="card-glass border-brand-gold/20 p-8"
          >
            <p className="font-display text-5xl text-brand-ink">{item.value}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-slate/80">{item.label}</p>
          </motion.article>
        ))}
      </section>

      <section id="popular-buildings" className="bg-mesh-dark py-20">
        <div className="luxury-container space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">New Developments</p>
            <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">Popular Buildings</h2>
            <p className="mt-4 text-white/75">
              Signature off-plan opportunities across Dubai designed for elevated living and long-term capital growth.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {developments.map((development) => (
              <DevelopmentCard key={development.id} development={development} />
            ))}
          </div>
        </div>
      </section>

      <section id="property-listings" className="luxury-container py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Portfolio</p>
            <h2 className="section-title mt-3">Luxury Property Listings</h2>
            <p className="mt-3 max-w-2xl text-brand-slate/80">
              Filter curated listings across apartments, penthouses, and investment opportunities.
            </p>
          </div>
          <div className="grid gap-3 rounded-3xl border border-brand-ink/10 bg-white/80 p-4 shadow-lg sm:grid-cols-2">
            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Property Type
              <select
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className="w-full rounded-full border border-brand-ink/15 bg-white px-4 py-3 text-sm"
              >
                <option>All</option>
                <option>Apartment</option>
                <option>Penthouse</option>
                <option>Investment Property</option>
              </select>
            </label>
            <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
              Bedrooms
              <select
                value={bedFilter}
                onChange={(event) => setBedFilter(event.target.value)}
                className="w-full rounded-full border border-brand-ink/15 bg-white px-4 py-3 text-sm"
              >
                <option>All</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-brand-ink p-10 text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Investment Advisory</p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl">Maximize Returns with UAE Market Experts</h3>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/roi-calculator"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand-ink transition hover:bg-white/90 sm:w-auto"
              >
                Calculate ROI
              </Link>
              <Link to="/contact" className="btn-primary w-full bg-brand-gold text-brand-ink hover:bg-[#d7ba92] sm:w-auto">
                Speak to an Agent
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;

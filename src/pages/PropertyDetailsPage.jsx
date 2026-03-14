import { Link, useParams } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';
import Seo from '../components/Seo';
import { formatAED, properties } from '../data/properties';

function PropertyDetailsPage() {
  const { slug } = useParams();
  const property = properties.find((entry) => entry.slug === slug) || properties[0];

  return (
    <>
      <Seo
        title={property.name}
        description={`${property.name} in ${property.location}. ${property.type} with ${property.bedrooms} bedrooms.`}
        path={`/property/${property.slug}`}
        image={property.images[0]}
      />

      <section className="luxury-container py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Property Details</p>
        <h1 className="mt-4 font-display text-5xl text-brand-ink">{property.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm font-semibold uppercase tracking-[0.12em] text-brand-slate/80">
          <span>{property.location}</span>
          <span>{property.bedrooms} Bedrooms</span>
          <span>{property.type}</span>
        </div>
      </section>

      <section className="luxury-container grid gap-8 pb-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <ImageSlider images={property.images} title={property.name} />
          <article className="card-glass p-8">
            <h2 className="font-display text-3xl text-brand-ink">Description</h2>
            <p className="mt-4 leading-relaxed text-brand-slate/85">{property.description}</p>
            <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Key Features</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.features.map((feature) => (
                <li key={feature} className="rounded-2xl border border-brand-ink/10 bg-white px-4 py-3 text-sm text-brand-slate">
                  {feature}
                </li>
              ))}
            </ul>
          </article>
          <article className="overflow-hidden rounded-3xl border border-brand-ink/10 bg-white">
            <iframe
              title="Property location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(property.location + ', Dubai, UAE')}&output=embed`}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </article>
        </div>

        <aside className="space-y-6">
          <article className="card-glass p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Price</p>
            <p className="mt-2 text-4xl font-bold text-brand-ink">{formatAED(property.price)}</p>
            <p className="mt-3 text-sm text-brand-slate/75">Transparent pricing with full investment advisory support.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link className="btn-primary" to="/contact">
                Contact Agent
              </Link>
              <Link className="btn-secondary" to="/contact">
                Contact Form
              </Link>
            </div>
          </article>

          <article className="rounded-3xl bg-brand-ink p-8 text-white">
            <h3 className="font-display text-3xl">Need ROI Projections?</h3>
            <p className="mt-3 text-sm text-white/75">
              Forecast rental and capital return in minutes with our UAE-focused ROI calculator.
            </p>
            <Link to="/roi-calculator" className="mt-5 inline-flex btn-secondary border-white/40 text-white hover:bg-white/15">
              Open ROI Calculator
            </Link>
          </article>
        </aside>
      </section>
    </>
  );
}

export default PropertyDetailsPage;

import { Link } from 'react-router-dom';
import { formatAED } from '../data/properties';

const FALLBACK_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80';

function PropertyCard({ property }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-brand-ink/10 bg-white shadow-luxe transition hover:-translate-y-1">
      <div className="relative">
        <img
          src={property.images[0]}
          alt={property.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
          }}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand-ink/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
          {property.type}
        </span>
      </div>
      <div className="space-y-4 p-6">
        <h3 className="font-display text-2xl leading-tight text-brand-slate">{property.name}</h3>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {property.images.slice(0, 3).map((image, idx) => (
            <img
              key={image}
              src={image}
              alt={`${property.name} gallery ${idx + 1}`}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
              }}
              className="h-14 w-20 flex-shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-brand-slate/80">
          <span>{property.location}</span>
          <span>{property.bedrooms} BR</span>
        </div>
        <p className="text-2xl font-bold text-brand-ink">{formatAED(property.price)}</p>
        <ul className="space-y-1 text-sm text-brand-slate/85">
          {property.features.slice(0, 3).map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link className="btn-primary w-full sm:w-auto" to={`/property/${property.slug}`}>
            View Details
          </Link>
          <Link className="btn-secondary w-full sm:w-auto" to="/contact">
            Contact
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;

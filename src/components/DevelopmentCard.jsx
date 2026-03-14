function DevelopmentCard({ development }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur-sm">
      <div className="overflow-hidden">
        <img
          src={development.image}
          alt={development.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src =
              'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80';
          }}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{development.location}</p>
        <h3 className="font-display text-3xl leading-tight">{development.name}</h3>
        <p className="text-sm text-white/80">{development.description}</p>
        <div className="grid grid-cols-2 gap-3 text-sm text-white/85">
          <span>Completion: {development.completionDate}</span>
          <span>From: {development.startingPrice}</span>
          <span className="col-span-2">Beds: {development.bedroomTypes}</span>
        </div>
        <a
          className="inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand-ink transition hover:bg-[#d7ba92]"
          href="/contact"
        >
          Contact
        </a>
      </div>
    </article>
  );
}

export default DevelopmentCard;

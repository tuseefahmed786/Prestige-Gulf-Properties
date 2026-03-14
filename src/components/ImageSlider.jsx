import { useEffect, useState } from 'react';

const FALLBACK_PROPERTY_IMAGE =
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80';

function ImageSlider({ images, title }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative overflow-hidden rounded-3xl">
      <img
        src={images[active]}
        alt={`${title} image ${active + 1}`}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
        }}
        className="h-80 w-full object-cover sm:h-[26rem]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />
      <div className="absolute bottom-4 left-4 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`h-2 w-8 rounded-full transition ${active === idx ? 'bg-white' : 'bg-white/45'}`}
            aria-label={`Show image ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;

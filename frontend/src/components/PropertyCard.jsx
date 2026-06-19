import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Pencil, Trash2, ArrowUpRight } from 'lucide-react';

const formatPrice = (price, purpose) => {
  const value = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(price);
  return purpose === 'Rent' ? `${value}/mo` : value;
};

export default function PropertyCard({ property, owned = false, onEdit, onDelete }) {
  const cover = property.images?.[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.4rem] border border-mist bg-white p-3 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      {/* Image with overlapping circular CTA */}
      <div className="relative">
        <Link to={`/properties/${property._id}`} className="block aspect-[4/3] overflow-hidden rounded-[1.1rem]">
          {cover ? (
            <img
              src={cover}
              alt={property.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-mist text-pine-400">No image</div>
          )}
        </Link>
        <span className="absolute left-3 top-3 chip bg-white/90 backdrop-blur">
          {property.purpose === 'Rent' ? 'For rent' : 'For sale'}
        </span>
        <Link
          to={`/properties/${property._id}`}
          className="round-cta absolute -bottom-4 right-4 shadow-soft"
          aria-label={`View ${property.title}`}
        >
          <ArrowUpRight className="h-5 w-5" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
        <Link to={`/properties/${property._id}`}>
          <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-pine-900 hover:text-pine-600">
            {property.title}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1 text-sm text-clay/55">
          <MapPin className="h-4 w-4" /> {property.city}, {property.country}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-clay/60">{property.description}</p>

        <div className="mt-4 flex items-center justify-between border-t border-mist pt-3">
          <div className="flex items-center gap-3 text-sm text-clay/70">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-pine-500" /> {property.bedrooms}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-pine-500" /> {property.bathrooms}
            </span>
          </div>
          <span className="rounded-pill bg-mist px-3 py-1 text-sm font-bold text-pine-700">
            {formatPrice(property.price, property.purpose)}
          </span>
        </div>

        {owned && (
          <div className="mt-3 flex gap-2">
            <button onClick={() => onEdit?.(property)} className="btn-ghost flex-1 py-2 text-sm">
              <Pencil className="h-4 w-4" /> Edit
            </button>
            <button
              onClick={() => onDelete?.(property)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-pill border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

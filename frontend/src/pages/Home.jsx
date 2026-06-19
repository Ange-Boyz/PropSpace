import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ShieldCheck, Sparkles, Home as HomeIcon, ArrowRight, Check } from 'lucide-react';
import api from '../api/client.js';
import PropertyCard from '../components/PropertyCard.jsx';
import { Loading, ErrorState } from '../components/States.jsx';

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [purpose, setPurpose] = useState('Rent');
  const [featured, setFeatured] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadFeatured = () => {
    setStatus('loading');
    api
      .get('/properties', { params: { limit: 3 } })
      .then(({ data }) => {
        setFeatured(data.items);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(loadFeatured, []);

  const goSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set('search', query);
    if (city) params.set('city', city);
    if (purpose) params.set('purpose', purpose);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div>
      {/* Split hero — solid pine panel beside a full-bleed interior */}
      <section className="mx-auto max-w-7xl px-5 pt-6">
        <div className="grid overflow-hidden rounded-[1.75rem] shadow-soft lg:grid-cols-2">
          {/* Left panel */}
          <div className="relative flex flex-col justify-center bg-pine-700 px-8 py-14 sm:px-12">
            <span className="flex w-fit items-center gap-2 rounded-pill bg-white/10 px-3 py-1.5 text-sm font-semibold text-white/90 ring-1 ring-white/15">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-pine-700">
                <Check className="h-3 w-3" />
              </span>
              Trusted listings
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Browse homes,
              <br />
              Apartment &amp; rentals
              <br />
              with ease
            </h1>
            <p className="mt-4 max-w-md text-white/70">
              Explore properties for rent and sale in Cameroon, list your own in minutes, and manage your
              whole portfolio from one clean dashboard.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/properties" className="inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3 font-semibold text-pine-700 transition hover:bg-pine-50">
                <Sparkles className="h-4 w-4" /> Start browsing
              </Link>
              <Link to="/register" className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20" aria-label="Create account">
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
          {/* Right image */}
          <div className="relative min-h-[280px]">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.Blsgj5h9CXyrlpypGQWJDAHaEu?w=1080&h=690&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Bright, modern living room with a grey sofa and large windows"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Floating search bar with Rent/Sale toggle */}
        <div className="relative z-10 mx-auto -mt-8 max-w-4xl rounded-[1.5rem] border border-mist bg-white p-3 shadow-soft sm:-mt-10">
          <div className="mb-3 flex justify-center gap-1 rounded-pill bg-mist p-1 sm:w-fit sm:mx-auto">
            {['Rent', 'Sale'].map((p) => (
              <button
                key={p}
                onClick={() => setPurpose(p)}
                className={`rounded-pill px-6 py-1.5 text-sm font-semibold transition ${
                  purpose === p ? 'bg-pine-600 text-white' : 'text-pine-700'
                }`}
              >
                For {p}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-clay/40" />
              <input
                className="field border-0 bg-mist/50 pl-11"
                placeholder="What are you looking for?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && goSearch()}
              />
            </div>
            <div className="relative flex-1">
              <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-clay/40" />
              <input
                className="field border-0 bg-mist/50 pl-11"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && goSearch()}
              />
            </div>
            <button onClick={goSearch} className="btn-primary sm:px-8">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Inventory / value props */}
      <section className="mx-auto max-w-7xl px-5 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-pine-500">Grow your inventory</p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-pine-900">
          Your listing dashboard, simplified
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-clay/60">
          Publish a home, keep your details current, and reach people searching for their next
          place; all from one calm, uncluttered workspace.
        </p>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {[
            { icon: HomeIcon, title: 'List in minutes', text: 'Add photos, price and details quickly.' },
            { icon: ShieldCheck, title: 'Secure by default', text: 'Protected accounts and listings.' },
            { icon: Sparkles, title: 'Stay in control', text: 'Edit or remove anytime.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl2 border border-mist bg-white p-6 text-left">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mist text-pine-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-semibold text-pine-900">{title}</h3>
              <p className="mt-1 text-sm text-clay/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="mx-auto max-w-7xl px-5 pb-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-pine-900">Featured homes</h2>
            <p className="mt-1 text-clay/60">A few places worth a closer look.</p>
          </div>
          <Link to="/properties" className="hidden items-center gap-1 font-semibold text-pine-600 hover:text-pine-700 sm:flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {status === 'loading' && <Loading label="Loading featured homes…" />}
        {status === 'error' && <ErrorState onRetry={loadFeatured} />}
        {status === 'done' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

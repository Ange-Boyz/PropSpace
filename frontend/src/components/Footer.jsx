import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-mist bg-mist/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-4">
        
        <div>
          <h4 className="mb-3 font-semibold text-pine-800">Explore</h4>
          <ul className="space-y-2 text-sm text-clay/60">
            <li><Link to="/properties" className="hover:text-pine-700">All listings</Link></li>
            <li><Link to="/register" className="hover:text-pine-700">Create account</Link></li>
            <li><Link to="/login" className="hover:text-pine-700">Log in</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-pine-800">Company</h4>
          <ul className="space-y-2 text-sm text-clay/60">
            <li>About</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-pine-600 font-display text-sm font-extrabold text-white">
              P
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-pine-700">PropSpace</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-clay/60">
            Browse homes, apartments and rentals with ease. List your property,
            manage your portfolio, and reach people looking for their next place.
          </p>
        </div>
      </div>
      <div className="border-t border-mist py-5 text-center text-sm text-clay/50">
        © {new Date().getFullYear()} PropSpace (Tchomakam Ange Cabrel). All rights reserved.
      </div>
    </footer>
  );
}

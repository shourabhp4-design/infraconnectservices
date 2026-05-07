import { Link } from 'react-router-dom';

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="focus-ring inline-flex items-center gap-3 rounded-lg" aria-label="Infraconnect home">
      <img src="/logo.png" alt="Infraconnect Logo" className="h-12 w-auto" />
      
      {!compact && (
        <span className="leading-none">
          <span className="block text-lg font-black tracking-wide text-white">Infraconnect</span>
          <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.24em] text-saffron/80">
            Billing Systems
          </span>
        </span>
      )}
    </Link>
  );
}

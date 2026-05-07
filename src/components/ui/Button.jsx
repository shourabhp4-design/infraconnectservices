import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const base =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition duration-300 sm:px-6';

const variants = {
  primary:
    'bg-gradient-to-r from-saffron to-ember text-carbon shadow-soft-orange hover:-translate-y-0.5 hover:shadow-glow',
  secondary:
    'border border-white/[0.12] bg-white/[0.07] text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-saffron/50 hover:bg-white/10',
  ghost: 'text-zinc-300 hover:text-saffron',
};

export default function Button({ children, to, href, variant = 'primary', icon = true, className = '', ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {typeof children === 'string' ? <span>{children}</span> : children}
      {icon && <FiArrowRight aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  );
}

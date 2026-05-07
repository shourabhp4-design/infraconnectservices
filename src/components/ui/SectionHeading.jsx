import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      className={`mx-auto flex max-w-3xl flex-col ${alignment} ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && (
        <span className="mb-4 rounded-md border border-saffron/25 bg-saffron/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-pretty text-base leading-8 text-zinc-400 sm:text-lg">{description}</p>}
    </motion.div>
  );
}

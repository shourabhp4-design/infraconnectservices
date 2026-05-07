import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

export default function FAQ({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto grid max-w-4xl gap-3">
      {items.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.question} className="glass-panel rounded-lg">
            <button
              className="focus-ring flex w-full items-center justify-between gap-4 rounded-lg px-5 py-5 text-left"
              onClick={() => setOpen(active ? -1 : index)}
              type="button"
              aria-expanded={active}
            >
              <span className="text-base font-bold text-white sm:text-lg">{item.question}</span>
              <FiChevronDown
                className={`shrink-0 text-saffron transition-transform ${active ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 leading-7 text-zinc-400">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

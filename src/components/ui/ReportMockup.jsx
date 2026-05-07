import { motion } from 'framer-motion';

export default function ReportMockup({ demo, compact = false }) {
  return (
    <motion.div
      className="glass-panel overflow-hidden rounded-lg"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.035] px-4 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">{demo.label}</p>
          <h3 className="mt-1 font-black text-white">{demo.title}</h3>
        </div>
        <span className="rounded-md border border-mint/25 bg-mint/10 px-2.5 py-1 text-xs font-bold text-mint">
          {demo.status}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] text-left text-sm">
          <thead>
            <tr className="text-zinc-500">
              {demo.columns.map((column) => (
                <th key={column} className="px-4 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {demo.rows.map((row) => (
              <tr key={row.join('-')} className="border-t border-white/[0.07] text-zinc-300">
                {row.map((cell, index) => (
                  <td key={cell} className={`px-4 ${compact ? 'py-2' : 'py-3'} ${index === row.length - 1 ? 'font-bold text-white' : ''}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-4">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Total value</span>
        <span className="text-lg font-black text-gradient">{demo.total}</span>
      </div>
    </motion.div>
  );
}

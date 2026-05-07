import { motion } from 'framer-motion';
import { FiAlertTriangle, FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';

const bars = [42, 66, 51, 78, 60, 88, 72];
const trips = [
  ['MH 12 AB 4581', 'Sand', '8 trips', 'Rs. 48,000'],
  ['CG 04 DX 9910', 'Gitti', '6 trips', 'Rs. 39,600'],
  ['RJ 27 KA 6124', 'Murrum', '5 trips', 'Rs. 27,500'],
];

export default function DashboardPreview() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-xl"
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
    >
      <div className="absolute -inset-4 rounded-lg bg-gradient-to-br from-saffron/20 via-transparent to-electric/10 blur-2xl" />
      <div className="glass-panel relative overflow-hidden rounded-lg">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">Owner Dashboard</p>
            <h3 className="mt-1 text-xl font-black text-white">May billing control</h3>
          </div>
          <span className="rounded-md border border-mint/25 bg-mint/10 px-3 py-1 text-xs font-bold text-mint">
            Live
          </span>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-3">
          {[
            ['Trip revenue', 'Rs. 7.42L', '+18%'],
            ['Diesel cost', 'Rs. 1.88L', '-4%'],
            ['Pending bills', 'Rs. 2.31L', '9 parties'],
          ].map(([label, value, meta]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-black/30 p-4">
              <p className="text-xs text-zinc-500">{label}</p>
              <p className="mt-2 text-xl font-black text-white">{value}</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-bold text-saffron">
                <FiArrowUpRight aria-hidden="true" />
                {meta}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 px-4 pb-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-lg border border-white/10 bg-black/25 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-white">Vehicle profit trend</p>
              <span className="text-xs text-zinc-500">7 days</span>
            </div>
            <div className="mt-5 flex h-28 items-end gap-2">
              {bars.map((bar, index) => (
                <motion.div
                  key={bar}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-ember to-saffron"
                  initial={{ height: 0 }}
                  animate={{ height: `${bar}%` }}
                  transition={{ duration: 0.65, delay: 0.35 + index * 0.05 }}
                />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-black/25 p-4">
            <p className="text-sm font-bold text-white">Exceptions</p>
            <div className="mt-4 grid gap-3">
              <div className="flex items-start gap-3 rounded-lg bg-saffron/10 p-3 text-sm">
                <FiAlertTriangle className="mt-0.5 text-saffron" aria-hidden="true" />
                <span className="text-zinc-300">2 diesel slips need vehicle confirmation</span>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-mint/10 p-3 text-sm">
                <FiCheckCircle className="mt-0.5 text-mint" aria-hidden="true" />
                <span className="text-zinc-300">9 payments matched with invoices</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 pb-5 pt-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <tbody>
                {trips.map((row) => (
                  <tr key={row[0]} className="border-b border-white/[0.07] last:border-0">
                    {row.map((cell, index) => (
                      <td key={cell} className={`py-3 pr-4 ${index === row.length - 1 ? 'font-black text-saffron' : 'text-zinc-300'}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { FaCalculator, FaChartPie, FaFileInvoiceDollar, FaGasPump, FaTable, FaTruckMoving } from 'react-icons/fa';
import GlassCard from './GlassCard.jsx';

const icons = {
  diesel: FaGasPump,
  invoice: FaFileInvoiceDollar,
  profit: FaChartPie,
  sheet: FaTable,
  trip: FaTruckMoving,
};

export default function WorkDemoCard({ demo, delay = 0 }) {
  const Icon = icons[demo.icon] || FaCalculator;

  return (
    <GlassCard className="flex h-full flex-col overflow-hidden" delay={delay}>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-saffron to-ember text-carbon shadow-glow">
            <Icon aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-black text-white">{demo.title}</h3>
            <p className="mt-2 leading-7 text-zinc-400">{demo.subtitle}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          {demo.stats.map((stat) => (
            <span key={stat} className="rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-xs font-bold text-zinc-200">
              {stat}
            </span>
          ))}
        </div>
        <div className="mt-5 overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full min-w-[520px] text-left text-sm">
            <tbody>
              {demo.rows.map((row, rowIndex) => (
                <tr key={row.join('-')} className={rowIndex === 0 ? 'bg-white/[0.04] text-zinc-500' : 'border-t border-white/[0.08] text-zinc-300'}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${cell}-${cellIndex}`} className={`px-3 py-3 ${rowIndex > 0 && cellIndex === row.length - 1 ? 'font-black text-saffron' : ''}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </GlassCard>
  );
}

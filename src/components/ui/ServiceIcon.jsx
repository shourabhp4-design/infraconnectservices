import {
  FaBalanceScale,
  FaChartLine,
  FaFileInvoiceDollar,
  FaGasPump,
  FaLaptopCode,
  FaRoute,
  FaTruckMoving,
} from 'react-icons/fa';

const icons = {
  balance: FaBalanceScale,
  chart: FaChartLine,
  diesel: FaGasPump,
  invoice: FaFileInvoiceDollar,
  route: FaRoute,
  software: FaLaptopCode,
  truck: FaTruckMoving,
};

export default function ServiceIcon({ name, className = '' }) {
  const Icon = icons[name] || FaChartLine;
  return (
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-saffron/10 text-saffron ${className}`}>
      <Icon aria-hidden="true" />
    </span>
  );
}

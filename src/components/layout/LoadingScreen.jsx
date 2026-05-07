import { motion } from 'framer-motion';
import Logo from '../ui/Logo.jsx';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-carbon"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-lg bg-saffron/25" />
          <Logo compact />
        </div>
        <motion.div
          className="h-1.5 w-44 overflow-hidden rounded-lg bg-white/10"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="h-full rounded-lg bg-gradient-to-r from-saffron to-ember"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

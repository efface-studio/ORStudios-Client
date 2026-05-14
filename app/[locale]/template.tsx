'use client';

import { motion } from 'framer-motion';
import { easeOut } from '@/lib/ease';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

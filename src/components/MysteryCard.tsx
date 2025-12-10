import { motion } from 'motion/react';
import { Gift } from 'lucide-react';
import { useState } from 'react';

interface MysteryCardProps {
  onReveal: () => void;
}

export function MysteryCard({ onReveal }: MysteryCardProps) {
  const [isRevealing, setIsRevealing] = useState(false);

  const handleReveal = () => {
    setIsRevealing(true);
    setTimeout(() => {
      onReveal();
    }, 600);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleReveal}
      className="relative aspect-[3/2] rounded-2xl bg-gradient-to-br from-[#80c047] to-[#68a035] p-6 shadow-xl cursor-pointer overflow-hidden"
      animate={isRevealing ? { rotateY: 90, opacity: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
      </div>
      
      <div className="relative h-full flex flex-col items-center justify-center text-white">
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Gift className="w-16 h-16 mb-4" />
        </motion.div>
        <h3 className="text-center mb-2">Mystery Reward</h3>
        <p className="text-sm opacity-90 text-center">Tap to reveal</p>
      </div>
      
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.div>
  );
}
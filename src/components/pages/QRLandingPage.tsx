import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { LuckyCodeButton } from '../LuckyCodeButton';
import AlharamLogo from '../../assets/alharam-logo.svg';

interface QRLandingPageProps {
  onStart: () => void;
}

export function QRLandingPage({ onStart }: QRLandingPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Enhanced background with subtle gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 -left-20 w-80 h-80 bg-gradient-to-br from-emerald-100/40 to-emerald-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-gradient-to-tr from-gray-200/30 to-gray-300/20 rounded-full blur-3xl" />
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: [0, 1, 0],
                y: [0, -100],
                x: Math.sin(i) * 50
              }}
              transition={{
                duration: 4,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut"
              }}
              style={{
                left: `${(i * 10) % 100}%`,
                top: `${(i * 15) % 100}%`
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full text-center relative z-10"
      >
        {/* Centered Large Logo Section */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 flex flex-col items-center"
        >
          {/* Large Main Logo */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ 
              type: 'spring', 
              bounce: 0.6, 
              duration: 0.8,
              delay: 0.3
            }}
            className="relative mb-8"
          >
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-2xl border-8 border-white/50 relative overflow-hidden">
              <img
                src={AlharamLogo}
                alt="Alharam"
                className="w-20 h-20 sm:w-28 sm:h-28 brightness-0 invert"
              />
              
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shine_2s_infinite]" />
              
            
            </div>
            
            {/* Outer glow ring */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-4 border-emerald-300/30 -m-4"
            />
          </motion.div>

          {/* Brand Name with Connection */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-4">
              <span className="text-gray-800 font-bold text-3xl sm:text-4xl tracking-tight">
                الهرم
              </span>
              <motion.span
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 360] 
                }}
                transition={{ 
                  scale: { duration: 2, repeat: Infinity },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                }}
                className="text-emerald-500 text-2xl"
              >
                ✦
              </motion.span>
              <span className="text-emerald-600 font-bold text-3xl sm:text-4xl tracking-tight">
                لاكي كود
              </span>
            </div>
            
            {/* Animated underline */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "8rem" }}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400 rounded-full"
            />
            
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-gray-600 text-sm font-medium mt-2"
            >
              برنامج المكافآت والولاء
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Message Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mb-10"
        >
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="mb-6 text-gray-900 text-2xl sm:text-3xl font-bold tracking-tight"
          >
            رموزك المحظوظة بانتظارك! 🎁
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4"
          >
            تهانينا على معاملتك الأخيرة! 
            <br />
            لقد حصلت على مكافآت حصرية – دعنا نكشفها معاً.
          </motion.p>
          
          
        </motion.div>

        {/* Animated Gifts Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="relative h-40 mb-12"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(-50%, -50%) translateX(${(i - 1) * 100}px)`,
              }}
            >
              <motion.div
                animate={{
                  y: [0, -30, 0],
                  rotateY: [0, 180, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.2, rotateZ: 10 }}
                className="relative"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-2xl border border-gray-100 flex items-center justify-center cursor-pointer group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">🎁</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shadow-md">
                    <span className="text-xs font-bold text-white">{i + 1}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ delay: 1.5 }}
          className="px-4"
        >
          <LuckyCodeButton
            onClick={onStart}
            fullWidth
            className="group relative overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 text-lg py-4"
          >
            <motion.span
              animate={{ x: [-100, 100] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            <span className="relative flex items-center justify-center gap-3">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="text-xl"
              >
                ✨
              </motion.span>
              اكشف مكافآتك الآن
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-xl"
              >
                →
              </motion.span>
            </span>
          </LuckyCodeButton>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
            className="mt-4 text-sm text-gray-500"
          >
            اضغط للكشف عن الهدايا الحصرية
          </motion.p>
        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(100%) rotate(45deg); }
        }
      `}</style>
    </div>
  );
}

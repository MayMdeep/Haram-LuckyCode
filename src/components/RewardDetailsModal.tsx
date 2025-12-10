import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, ExternalLink, Clock } from 'lucide-react';
import { Reward } from './RewardCard';
import { toast } from 'sonner@2.0.3';

interface RewardDetailsModalProps {
  reward: Reward | null;
  isOpen: boolean;
  onClose: () => void;
}

export function RewardDetailsModal({ reward, isOpen, onClose }: RewardDetailsModalProps) {
  if (!reward) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(reward.code);
    toast.success('Code copied to clipboard!');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between z-10">
                <h2>Reward Details</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Partner Info */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white overflow-hidden">
                    {reward.partnerLogo ? (
                      <img src={reward.partnerLogo} alt={reward.partner} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">{reward.partner[0]}</span>
                    )}
                  </div>
                  <div>
                    <h3>{reward.partner}</h3>
                    <p className="text-[#6e7272]">{reward.discount}</p>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <p className="text-sm text-[#6e7272] mb-2">Promo Code</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 p-4 rounded-xl bg-[#f9f9f9] border-2 border-dashed border-[#80c047]">
                      <p className="font-mono tracking-wider text-center text-[#1d1d1d]">{reward.code}</p>
                    </div>
                    <button
                      onClick={handleCopyCode}
                      className="p-4 rounded-xl bg-[#80c047] text-white hover:bg-[#72ab3d] transition-colors"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Validity */}
                <div className="mb-6 p-4 rounded-xl bg-blue-50">
                  <div className="flex items-center gap-2 text-sm text-blue-600 mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Validity Period</span>
                  </div>
                  <p className="text-sm text-[#454545]">
                    {reward.validFrom} - {reward.validTo}
                  </p>
                </div>

                {/* Instructions */}
                {reward.instructions && (
                  <div className="mb-6">
                    <h4 className="mb-2 text-[#454545]">How to Use</h4>
                    <p className="text-sm text-[#6e7272] leading-relaxed">{reward.instructions}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={handleCopyCode}
                    className="flex-1 py-3 rounded-xl bg-[#80c047] text-white hover:bg-[#72ab3d] transition-colors flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy Code
                  </button>
                  <button
                    onClick={() => {
                      toast.info('Redirecting to partner website...');
                    }}
                    className="flex-1 py-3 rounded-xl bg-[#454545] text-white hover:bg-[#353535] transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Use Now
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

import { motion } from 'motion/react';
import { Copy, ExternalLink, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export interface Reward {
  id: string;
  partner: string;
  partnerLogo: string;
  discount: string;
  code: string;
  validFrom: string;
  validTo: string;
  status: 'new' | 'revealed' | 'expired';
  instructions?: string;
}

interface RewardCardProps {
  reward: Reward;
  onClick?: () => void;
}

export function RewardCard({ reward, onClick }: RewardCardProps) {
  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(reward.code);
    toast.success('Code copied to clipboard!');
  };

  const isExpired = reward.status === 'expired';

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90 }}
      animate={{ opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={!isExpired ? { scale: 1.02 } : {}}
      onClick={onClick}
      className={`rounded-2xl bg-white shadow-lg overflow-hidden ${
        onClick && !isExpired ? 'cursor-pointer' : ''
      } ${isExpired ? 'opacity-60' : ''}`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white overflow-hidden">
              {reward.partnerLogo ? (
                <img src={reward.partnerLogo} alt={reward.partner} className="w-full h-full object-cover" />
              ) : (
                <span>{reward.partner[0]}</span>
              )}
            </div>
            <div>
              <h3 className="text-[#1d1d1d]">{reward.partner}</h3>
              <p className="text-sm text-[#6e7272]">{reward.discount}</p>
            </div>
          </div>
          {reward.status === 'revealed' && (
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs">
              Revealed
            </span>
          )}
          {isExpired && (
            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs">
              Expired
            </span>
          )}
        </div>

        {/* Code */}
        <div className="mb-4 p-4 rounded-xl bg-[#f9f9f9] border-2 border-dashed border-[#80c047]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6e7272] mb-1">Promo Code</p>
              <p className="font-mono tracking-wider text-[#1d1d1d]">{reward.code}</p>
            </div>
            <button
              onClick={handleCopyCode}
              disabled={isExpired}
              className="p-2 rounded-lg bg-[#80c047] text-white hover:bg-[#72ab3d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Validity */}
        <div className="flex items-center gap-2 text-sm text-[#6e7272] mb-4">
          <Clock className="w-4 h-4" />
          <span>Valid until {reward.validTo}</span>
        </div>

        {/* Action button */}
        {!isExpired && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              toast.info('Redirecting to partner website...');
            }}
            className="w-full py-3 rounded-xl bg-[#454545] text-white hover:bg-[#353535] transition-colors flex items-center justify-center gap-2"
          >
            Use Now
            <ExternalLink className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

import { motion } from 'motion/react';
import { Hash, ArrowLeft } from 'lucide-react';
import { LuckyCodeButton } from '../LuckyCodeButton';
import { LuckyCodeInput } from '../LuckyCodeInput';
import { useState } from 'react';

interface TransactionIDPageProps {
  onContinue: (transactionId: string) => void;
  onBack: () => void;
}

export function TransactionIDPage({ onContinue, onBack }: TransactionIDPageProps) {
  const [transactionId, setTransactionId] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!transactionId || transactionId.length < 6) {
      setError('Please enter a valid transaction ID');
      return;
    }
    onContinue(transactionId);
  };

  return (
    <div className="min-h-screen flex flex-col p-4 bg-[#f9f9f9] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#80c047] rounded-full blur-3xl" />
      </div>
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 mb-8 pt-4 relative z-10"
      >
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-[#1d1d1d]">Transaction ID</h2>
          <p className="text-sm text-[#6e7272]">Step 2 of 2</p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-md w-full"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', bounce: 0.5 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white mx-auto mb-8"
          >
            <Hash className="w-10 h-10" />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-8"
          >
            <h1 className="mb-2 text-[#1d1d1d]">Enter Transaction ID</h1>
            <p className="text-[#6e7272]">
              You can find this on your transaction receipt
            </p>
          </motion.div>

          {/* Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <LuckyCodeInput
              type="text"
              placeholder="Enter transaction ID"
              value={transactionId}
              onChange={(e) => {
                setTransactionId(e.target.value);
                setError('');
              }}
              error={error}
              className="text-center text-xl tracking-wider"
            />
          </motion.div>

          {/* Helper text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-6 p-4 rounded-xl bg-blue-50"
          >
            <p className="text-sm text-blue-600 text-center">
              💡 Your transaction ID is printed on your receipt
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <LuckyCodeButton onClick={handleContinue} fullWidth>
              View My Lucky Codes
            </LuckyCodeButton>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
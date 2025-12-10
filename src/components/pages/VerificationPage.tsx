import { motion } from 'motion/react';
import { Phone, Hash, ArrowLeft } from 'lucide-react';
import { LuckyCodeButton } from '../LuckyCodeButton';
import { LuckyCodeInput } from '../LuckyCodeInput';
import { useState } from 'react';

interface VerificationPageProps {
  onContinue: (phoneNumber: string, transactionId: string) => void;
  onBack: () => void;
}

export function VerificationPage({ onContinue, onBack }: VerificationPageProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [errors, setErrors] = useState<{ phone?: string; transaction?: string }>({});

  const handleContinue = () => {
    const newErrors: { phone?: string; transaction?: string } = {};

    if (!phoneNumber || phoneNumber.length < 7) {
      newErrors.phone = 'يرجى إدخال رقم هاتف صالح';
    }

    if (!transactionId || transactionId.length < 6) {
      newErrors.transaction = 'يرجى إدخال معرف المعاملة صالح';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onContinue(phoneNumber, transactionId);
  };

  return (
    <div className="min-h-screen flex flex-col p-4 bg-[#f9f9f9] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#80c047] rounded-full blur-3xl" />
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
          <h2 className="text-[#1d1d1d]">التحقق</h2>
          <p className="text-sm text-[#6e7272]">أدخل بياناتك</p>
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
          {/* Icons */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', bounce: 0.5 }}
              className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white"
            >
              <Phone className="w-8 h-8" />
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', bounce: 0.5 }}
              className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white"
            >
              <Hash className="w-8 h-8" />
            </motion.div>
          </div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="mb-2 text-[#1d1d1d]">أدخل بياناتك</h1>
            <p className="text-[#6e7272]">
              نحتاج إلى رقم هاتفك ومعرف المعاملة للتحقق
            </p>
          </motion.div>

          {/* Phone Number Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <label className="block text-sm mb-2 text-[#454545]">
              رقم الهاتف
            </label>
            <LuckyCodeInput
              type="tel"
              prefix="+963"
              placeholder="XXX XXX XXX"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                setErrors({ ...errors, phone: undefined });
              }}
              error={errors.phone}
              className="text-xl"
            />
            <p className="text-xs text-[#6e7272] mt-2">
              أدخل رقم هاتف المرسل في معاملتك
            </p>
          </motion.div>

          {/* Transaction ID Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-6"
          >
            <label className="block text-sm mb-2 text-[#454545]">
              معرف المعاملة
            </label>
            <LuckyCodeInput
              type="text"
              placeholder="أدخل معرف المعاملة"
              value={transactionId}
              onChange={(e) => {
                setTransactionId(e.target.value);
                setErrors({ ...errors, transaction: undefined });
              }}
              error={errors.transaction}
              className="text-xl tracking-wider"
            />
            <p className="text-xs text-[#6e7272] mt-2">
              يمكنك العثور عليه في إيصال المعاملة الخاص بك
            </p>
          </motion.div>

          {/* Helper text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mb-6 p-4 rounded-xl bg-blue-50"
          >
            <p className="text-sm text-blue-600 text-center">
              💡 رقم معرف المعاملة مطبوع على إيصالك
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <LuckyCodeButton
              onClick={handleContinue}
              fullWidth
              className="relative z-50"
            >
              عرض رموزي المحظوظة
            </LuckyCodeButton>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

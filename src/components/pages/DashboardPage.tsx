import { motion } from 'motion/react';
import { Gift, ArrowLeft, Info } from 'lucide-react';
import { LuckyCodeTabs } from '../LuckyCodeTabs';
import { MysteryCard } from '../MysteryCard';
import { RewardCard, Reward } from '../RewardCard';
import { RewardDetailsModal } from '../RewardDetailsModal';
import { useState } from 'react';

interface DashboardPageProps {
  onBack: () => void;
}

// Mock data (optional: you can translate text for discounts and instructions if needed)
const mockRewards: Reward[] = [
  {
    id: '1',
    partner: 'YallaGo',
    partnerLogo: '',
    discount: 'خصم 10٪ على رحلتك القادمة',
    code: 'LUCKY10YG',
    validFrom: '10 ديسمبر 2024',
    validTo: '10 يناير 2025',
    status: 'new',
    instructions: 'أدخل هذا الرمز عند الدفع عند حجز رحلتك للحصول على خصم 10٪ من إجمالي الأجرة.',
  },
  {
    id: '2',
    partner: 'FoodExpress',
    partnerLogo: '',
    discount: 'خصم 15٪ على الطلبات فوق $20',
    code: 'FOOD15LC',
    validFrom: '10 ديسمبر 2024',
    validTo: '15 يناير 2025',
    status: 'new',
    instructions: 'استخدم هذا الرمز الترويجي أثناء الدفع. الحد الأدنى للطلب هو $20.',
  },
  {
    id: '3',
    partner: 'TechStore',
    partnerLogo: '',
    discount: 'شحن مجاني لجميع الطلبات',
    code: 'FREESHIP24',
    validFrom: '10 ديسمبر 2024',
    validTo: '31 ديسمبر 2024',
    status: 'revealed',
    instructions: 'استخدم هذا الرمز عند الدفع للحصول على شحن مجاني لأي طلب دون حد أدنى للشراء.',
  },
  {
    id: '4',
    partner: 'CafeBreak',
    partnerLogo: '',
    discount: 'اشترِ 1 واحصل على 1 مجانًا',
    code: 'BOGO2024',
    validFrom: '1 نوفمبر 2024',
    validTo: '1 ديسمبر 2024',
    status: 'expired',
    instructions: 'اعرض هذا الرمز عند الكاونتر للاستفادة من عرض اشترِ 1 واحصل على 1 مجانًا على عناصر مختارة.',
  },
  {
    id: '5',
    partner: 'GymFit',
    partnerLogo: '',
    discount: 'خصم 20٪ على الاشتراك الشهري',
    code: 'FIT20NOW',
    validFrom: '10 ديسمبر 2024',
    validTo: '31 يناير 2025',
    status: 'new',
    instructions: 'قدّم هذا الرمز عند الاشتراك الشهري للحصول على خصم 20٪ على الشهر الأول.',
  },
  {
    id: '6',
    partner: 'BookHub',
    partnerLogo: '',
    discount: 'خصم $5 على مشتريات تزيد عن $25',
    code: 'READ5OFF',
    validFrom: '10 ديسمبر 2024',
    validTo: '10 فبراير 2025',
    status: 'revealed',
    instructions: 'استخدم هذا الرمز عند الدفع للحصول على خصم $5 على أي شراء بقيمة $25 أو أكثر.',
  },
];

export function DashboardPage({ onBack }: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState('new');
  const [rewards, setRewards] = useState(mockRewards);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleReveal = (rewardId: string) => {
    setRewards((prev) =>
      prev.map((reward) =>
        reward.id === rewardId ? { ...reward, status: 'revealed' as const } : reward
      )
    );
  };

  const newRewards = rewards.filter((r) => r.status === 'new');
  const revealedRewards = rewards.filter((r) => r.status === 'revealed');
  const expiredRewards = rewards.filter((r) => r.status === 'expired');

  const tabs = [
    { id: 'new', label: 'جديد', count: newRewards.length },
    { id: 'revealed', label: 'تم الكشف', count: revealedRewards.length },
    { id: 'expired', label: 'منتهي', count: expiredRewards.length },
  ];

  const handleRewardClick = (reward: Reward) => {
    setSelectedReward(reward);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-8 bg-[#f9f9f9]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-sm sticky top-0 z-10"
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1">
              <h1 className="text-[#1d1d1d]">رموز المحظوظة</h1>
              <p className="text-sm text-[#6e7272]">لوحة التحكم في مكافآتك</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#80c047] to-[#68a035] flex items-center justify-center text-white">
              <Gift className="w-6 h-6" />
            </div>
          </div>

          {/* Tabs */}
          <LuckyCodeTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 mt-8">
        {/* New Tab */}
        {activeTab === 'new' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {newRewards.length > 0 ? (
              <>
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-600">
                    <p className="mb-1">اضغط على أي بطاقة غامضة للكشف عن مكافأتك!</p>
                    <p className="text-blue-500">لديك {newRewards.length} مكافآت جديدة لم يتم الكشف عنها بعد.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {newRewards.map((reward, index) => (
                    <motion.div
                      key={reward.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <MysteryCard
                        onReveal={() => {
                          handleReveal(reward.id);
                          setTimeout(() => {
                            handleRewardClick({ ...reward, status: 'revealed' });
                          }, 700);
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-[#454545] mb-2">لا توجد مكافآت جديدة</h3>
                <p className="text-[#6e7272]">تحقق مرة أخرى بعد معاملتك التالية!</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Revealed Tab */}
        {activeTab === 'revealed' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {revealedRewards.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {revealedRewards.map((reward, index) => (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <RewardCard reward={reward} onClick={() => handleRewardClick(reward)} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-[#454545] mb-2">لا توجد مكافآت مكشوفة بعد</h3>
                <p className="text-[#6e7272]">اكشف بطاقاتك الغامضة لتظهر هنا!</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Expired Tab */}
        {activeTab === 'expired' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {expiredRewards.length > 0 ? (
              <>
                <div className="p-4 rounded-xl bg-gray-100 border border-gray-200 text-center">
                  <p className="text-sm text-[#6e7272]">
                    هذه المكافآت منتهية الصلاحية، لكن يمكنك معرفة المزيد عن شركائنا
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {expiredRewards.map((reward, index) => (
                    <motion.div
                      key={reward.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <RewardCard reward={reward} />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-[#454545] mb-2">لا توجد مكافآت منتهية</h3>
                <p className="text-[#6e7272]">لقد حصلت على كل شيء حتى الآن!</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <RewardDetailsModal
        reward={selectedReward}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

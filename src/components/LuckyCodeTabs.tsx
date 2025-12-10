import { motion } from 'motion/react';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface LuckyCodeTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function LuckyCodeTabs({ tabs, activeTab, onTabChange }: LuckyCodeTabsProps) {
  return (
    <div className="flex gap-2 p-1 bg-white rounded-xl shadow-sm">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className="relative flex-1 px-4 py-3 rounded-lg transition-colors duration-200"
        >
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-[#80c047] rounded-lg"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span
            className={`relative z-10 transition-colors duration-200 ${
              activeTab === tab.id ? 'text-white' : 'text-[#6e7272]'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                {tab.count}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

import { ReactNode, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';

interface DeviceShowcaseProps {
  children: ReactNode;
}

export function DeviceShowcase({ children }: DeviceShowcaseProps) {
  const [view, setView] = useState<'desktop' | 'mobile' | 'both'>('both');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      {/* View Toggle */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-xl shadow-sm p-2 flex gap-2 inline-flex">
          <button
            onClick={() => setView('desktop')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              view === 'desktop' ? 'bg-[#80c047] text-white' : 'text-[#454545] hover:bg-gray-100'
            }`}
          >
            <Monitor className="w-4 h-4" />
            Desktop
          </button>
          <button
            onClick={() => setView('mobile')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              view === 'mobile' ? 'bg-[#80c047] text-white' : 'text-[#454545] hover:bg-gray-100'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Mobile
          </button>
          <button
            onClick={() => setView('both')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              view === 'both' ? 'bg-[#80c047] text-white' : 'text-[#454545] hover:bg-gray-100'
            }`}
          >
            Both
          </button>
        </div>
      </div>

      {/* Showcase */}
      <div className="max-w-7xl mx-auto">
        <div className={`grid gap-8 ${view === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          {/* Desktop View */}
          {(view === 'desktop' || view === 'both') && (
            <div className="flex flex-col items-center">
              <div className="mb-4 flex items-center gap-2 text-[#454545]">
                <Monitor className="w-5 h-5" />
                <span>Desktop (1440px)</span>
              </div>
              <div className="w-full max-w-[1440px] bg-white rounded-2xl shadow-2xl overflow-hidden" style={{ height: '800px' }}>
                <div className="h-full overflow-auto">
                  {children}
                </div>
              </div>
            </div>
          )}

          {/* Mobile View */}
          {(view === 'mobile' || view === 'both') && (
            <div className="flex flex-col items-center">
              <div className="mb-4 flex items-center gap-2 text-[#454545]">
                <Smartphone className="w-5 h-5" />
                <span>Mobile (375px)</span>
              </div>
              <div className="bg-gray-800 rounded-[3rem] p-4 shadow-2xl">
                <div className="bg-white rounded-[2.5rem] overflow-hidden" style={{ width: '375px', height: '812px' }}>
                  <div className="h-full overflow-auto">
                    {children}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

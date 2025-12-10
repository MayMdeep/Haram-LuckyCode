import { ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
}

export function ResponsiveContainer({ children }: ResponsiveContainerProps) {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      {/* Desktop view - centered with max width */}
      <div className="hidden md:flex items-center justify-center min-h-screen p-8">
        <div className="w-full max-w-[1440px] bg-background rounded-3xl shadow-2xl overflow-hidden">
          {children}
        </div>
      </div>

      {/* Mobile view - full screen */}
      <div className="md:hidden">
        {children}
      </div>
    </div>
  );
}

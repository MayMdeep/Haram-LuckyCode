import { InputHTMLAttributes, forwardRef } from 'react';

interface LuckyCodeInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefix?: string;
}

export const LuckyCodeInput = forwardRef<HTMLInputElement, LuckyCodeInputProps>(
  ({ label, error, prefix, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-2 text-[#454545]">
            {label}
          </label>
        )}
        <div className="relative">
          {prefix && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6e7272]">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            className={`
              w-full px-4 py-4 rounded-xl bg-white border-2 
              ${error ? 'border-red-500' : 'border-gray-200'}
              focus:border-[#80c047] focus:outline-none focus:ring-4 focus:ring-[#80c047]/10
              transition-all duration-200
              ${prefix ? 'pl-16' : ''}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

LuckyCodeInput.displayName = 'LuckyCodeInput';
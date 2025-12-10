import { motion } from 'motion/react';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface LuckyCodeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export const LuckyCodeButton = forwardRef<HTMLButtonElement, LuckyCodeButtonProps>(
  ({ variant = 'primary', fullWidth = false, className = '', children, ...props }, ref) => {
    const baseStyles = 'px-6 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variantStyles = {
      primary: 'bg-[#80c047] text-white hover:bg-[#72ab3d] shadow-md hover:shadow-lg active:scale-98',
      secondary: 'bg-[#454545] text-white hover:bg-[#353535] shadow-md hover:shadow-lg active:scale-98',
      ghost: 'bg-transparent text-[#454545] hover:bg-gray-100 active:scale-98'
    };
    
    const widthStyle = fullWidth ? 'w-full' : '';
    
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${variantStyles[variant]} ${widthStyle} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

LuckyCodeButton.displayName = 'LuckyCodeButton';

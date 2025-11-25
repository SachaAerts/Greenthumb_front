import type {ReactNode} from 'react';

interface AlertProps {
  variant: 'success' | 'error' | 'info';
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  success: 'bg-green-50 border-green-200 text-green-800',
  error: 'bg-red-50 border-red-200 text-red-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
};

export const Alert = ({ variant, children, className = '' }: AlertProps) => {
  return (
    <div className={`p-4 border rounded-lg ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
};
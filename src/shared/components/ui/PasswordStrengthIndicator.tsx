import { PasswordValidator } from '@/shared/utils/validators/password.validator.ts';
import { Check, X } from 'lucide-react';

interface PasswordStrengthIndicatorProps {
  password: string;
}

export const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  if (!password) return null;

  const strength = PasswordValidator.getStrength(password);

  const checks = [
    { label: 'Au moins 8 caractères', test: password.length >= 8 },
    { label: 'Au moins une majuscule', test: /[A-Z]/.test(password) },
    { label: 'Au moins une minuscule', test: /[a-z]/.test(password) },
    { label: 'Au moins un chiffre', test: /[0-9]/.test(password) },
  ];

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded transition-all ${
              level < strength.score ? strength.color : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
      <div className="text-xs space-y-1">
        {checks.map((check, index) => (
          <div key={index} className="flex items-center gap-1 text-muted-foreground">
            {check.test ? (
              <Check className="w-3 h-3 text-green-600" />
            ) : (
              <X className="w-3 h-3 text-red-600" />
            )}
            <span className={check.test ? 'text-green-600' : ''}>{check.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
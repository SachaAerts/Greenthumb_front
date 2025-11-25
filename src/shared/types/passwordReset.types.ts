export interface PasswordResetRequestDto {
  email: string;
}

export interface PasswordResetVerifyDto {
  email: string;
  code: string;
}

export interface PasswordResetConfirmDto {
  code: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
}

export interface PasswordStrength {
  score: number; // 0-4
  label: string; // 'Très faible', 'Faible', 'Moyen', 'Fort', 'Très fort'
  color: string; // Classe CSS Tailwind
}
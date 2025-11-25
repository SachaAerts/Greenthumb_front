import type {PasswordValidation, PasswordStrength} from '@/shared/types/passwordReset.types';

export class PasswordValidator {
  private static readonly MIN_LENGTH = 8;

  static validate(password: string, confirmPassword?: string): PasswordValidation {
    const errors: string[] = [];

    if (password.length < this.MIN_LENGTH) {
      errors.push(`Le mot de passe doit contenir au moins ${this.MIN_LENGTH} caractères`);
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Le mot de passe doit contenir au moins une minuscule');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Le mot de passe doit contenir au moins une majuscule');
    }

    if (!/[0-9]/.test(password)) {
      errors.push('Le mot de passe doit contenir au moins un chiffre');
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      errors.push('Les mots de passe ne correspondent pas');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  static getStrength(password: string): PasswordStrength {
    let score = 0;

    if (password.length >= this.MIN_LENGTH) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++; // Caractères spéciaux

    const strengthMap: Record<number, { label: string; color: string }> = {
      0: { label: 'Très faible', color: 'bg-red-500' },
      1: { label: 'Faible', color: 'bg-orange-500' },
      2: { label: 'Moyen', color: 'bg-yellow-500' },
      3: { label: 'Fort', color: 'bg-lime-500' },
      4: { label: 'Très fort', color: 'bg-green-500' },
    };

    return {
      score,
      ...strengthMap[Math.min(score, 4)],
    };
  }
}
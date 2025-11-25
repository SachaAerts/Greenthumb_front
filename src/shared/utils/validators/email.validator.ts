export class EmailValidator {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  static validate(email: string): { isValid: boolean; error?: string } {
    if (!email.trim()) {
      return { isValid: false, error: 'Veuillez saisir votre adresse email' };
    }

    if (!this.EMAIL_REGEX.test(email)) {
      return { isValid: false, error: 'Veuillez saisir une adresse email valide' };
    }

    return { isValid: true };
  }
}
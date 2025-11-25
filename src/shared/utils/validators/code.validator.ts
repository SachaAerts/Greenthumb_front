export class CodeValidator {
  private static readonly CODE_LENGTH = 6;
  private static readonly CODE_REGEX = /^\d{6}$/;

  static validate(code: string): { isValid: boolean; error?: string } {
    if (code.length !== this.CODE_LENGTH) {
      return { isValid: false, error: `Le code doit contenir exactement ${this.CODE_LENGTH} chiffres` };
    }

    if (!this.CODE_REGEX.test(code)) {
      return { isValid: false, error: 'Le code ne doit contenir que des chiffres' };
    }

    return { isValid: true };
  }

  static sanitize(input: string): string {
    return input.replace(/\D/g, '').slice(0, this.CODE_LENGTH);
  }
}
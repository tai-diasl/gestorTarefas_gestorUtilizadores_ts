export class GlobalValidators {
  static isValidEmail(email: string): boolean {
    if (!email || email.trim().length === 0) {
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  }

  static isNonEmpty(text: string): boolean {
    return text.trim().length > 0;
  }

  static isPositiveNumber(value: number): boolean {
    return value > 0;
  }

  static minLength(text: string, size: number): boolean {
    return text.trim().length >= size;
  }
}
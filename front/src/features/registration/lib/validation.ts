import type { UserTypeWithoutId } from "../../../entities/Users/types/UserType";

export type ValidationErrorsType = {
  username?: string;
  email?: string;
  password?: string;
}  

export type ValidationResultType = {
    isValid: boolean,
    errors: ValidationErrorsType
}

function validateUsername(username: string): string | undefined {
  if (!username.trim()) {
    return "Твое поле Username пустое, заполни его чем-нибудь";
  }
  if (username.length < 3) {
    return "<3";
  }
  if (username.length > 50) {
    return "Не больше 50 символов пожалуйста!!!";
  }
  return undefined;
}

function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return "Твое поле Email пустое, заполни его чем-нибудь";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Некорректный email";
  }
  return undefined;
}

function validatePassword(password: string): string | undefined {
  if (!password.trim()) {
    return "Твое поле пустое Password, заполни его чем-нибудь";
  }
  if (password.length < 6) {
    return "<6";
  }
  if (password.length > 50) {
    return "Не больше 50 символов пожалуйста!!!";
  }

  return undefined;
}
 
export function validateRegForm(form: UserTypeWithoutId): ValidationResultType {
  const errors: ValidationErrorsType = {};

  const usernameError = validateUsername(form.username);
  if (usernameError) {
    errors.username = usernameError;
  }

  const emailError = validateEmail(form.email);
  if (emailError) {
    errors.email = emailError;
  }

  const passwordError = validatePassword(form.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}


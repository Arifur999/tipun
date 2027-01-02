import { forgetLogin } from "@/lib/forgetLogin";
import { ApiError, httpClient } from "@/lib/httpClient";
import type { GoogleStep, LoginStep, Me } from "@/types/auth.types";
import type { GoogleBackInput, LanguageInput, LoginCodeInput, LoginInput, NewPasswordInput, SignupCodeInput, SignupInput } from "@/zod/auth.validation";

export const authService = {
  startSignup: (form: SignupInput) => httpClient.post<{ signupId: string }>("/auth/signup", form),
  resendSignupCode: (signupId: string) => httpClient.post<undefined>("/auth/signup/resend", { signupId }),
  finishSignup: (form: SignupCodeInput) => httpClient.post<undefined>("/auth/signup/verify", form),
  login: (form: LoginInput) => httpClient.post<LoginStep>("/auth/login", form),
  resendLoginCode: () => httpClient.post<undefined>("/auth/login/resend"),
  finishLogin: (form: LoginCodeInput) => httpClient.post<undefined>("/auth/login/verify", form),
  /** Where at Google this browser has to go */
  startGoogle: (form: LanguageInput) => httpClient.post<{ url: string }>("/auth/google", form),
  finishGoogle: (form: GoogleBackInput) => httpClient.post<GoogleStep>("/auth/google/back", form),
  /** The sign up form of someone who came back from Google and then opened the page again */
  unfinishedGoogle: () => httpClient.get<GoogleStep>("/auth/google/unfinished"),
  me: () => httpClient.get<Me>("/auth/me"),
  /** Without an answer from the API the login still ends here, because the next person at this computer may be a stranger. */
  logout: () =>
    httpClient.post<undefined>("/auth/logout").catch((error: unknown) => {
      if (error instanceof ApiError) return forgetLogin();
      throw error;
    }),
  resendConfirmMail: () => httpClient.post<undefined>("/auth/email/resend"),
  confirmEmail: (token: string) => httpClient.post<undefined>("/auth/email/confirm", { token }),
  forgotPassword: (email: string) => httpClient.post<undefined>("/auth/password/forgot", { email }),
  resetPassword: (form: NewPasswordInput) => httpClient.post<undefined>("/auth/password/reset", form),
};

/** What a form says that asks for the password again. Every copy with such a form takes these in. */
export const passwordWords = {
  bn: {
    password: "আপনার পাসওয়ার্ড",
    showPassword: "পাসওয়ার্ড দেখান",
    passwordProblem: "পাসওয়ার্ড লিখুন।",
    passwordWrong: "পাসওয়ার্ডটা ঠিক নেই।",
  },
  en: {
    password: "Your password",
    showPassword: "Show password",
    passwordProblem: "Write your password.",
    passwordWrong: "The password is not right.",
  },
};

export type PasswordWords = (typeof passwordWords)["bn"];

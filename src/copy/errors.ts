import { defineCopy } from "@/lib/i18n";

/** What the API can answer when something does not work, in words. {minutes} is how long to wait. */
export const errorsCopy = defineCopy({
  bn: {
    VALIDATION_FAILED: "দাগ দেওয়া ঘরগুলো একবার দেখে নিন।",
    BAD_REQUEST: "ঠিকমতো পৌঁছায়নি। আবার চেষ্টা করুন।",
    NOT_LOGGED_IN: "আগে লগইন করুন।",
    WRONG_LOGIN: "নম্বর, ইমেইল বা পাসওয়ার্ড ঠিক নেই। ইমেইল এখনো নিশ্চিত না করলে মোবাইল নম্বর দিন।",
    WRONG_CODE: "কোডটা ঠিক নেই।",
    CODE_EXPIRED: "এই কোড আর চলবে না। আবার কোড পাঠান।",
    STEP_EXPIRED: "অনেক সময় চলে গেছে। শুরু থেকে আবার করুন।",
    LINK_EXPIRED: "এই লিংক আর চলবে না। নতুন লিংক নিন।",
    WEAK_PASSWORD: "এই পাসওয়ার্ড সহজে আন্দাজ করা যায়। নিজের নম্বর, ইমেইল বা চেনা শব্দ ছাড়া অন্য কিছু দিন।",
    EMAIL_TAKEN: "এই ইমেইল আগেই অন্য একটা অ্যাকাউন্টে আছে।",
    PHONE_TAKEN: "এই নম্বরে আগেই অ্যাকাউন্ট আছে। লগইন করুন।",
    ALREADY_EXISTS: "এটা আগেই আছে।",
    ACCOUNT_LOCKED: "৫ বার ভুল কোড দেওয়া হয়েছে। ১৫ মিনিট পরে আবার চেষ্টা করুন।",
    TOO_MANY_TRIES: "অনেকবার চেষ্টা হয়েছে। {minutes} মিনিট পরে আবার চেষ্টা করুন।",
    ACCOUNT_SUSPENDED: "এই অ্যাকাউন্ট বন্ধ আছে। আমাদের সাথে যোগাযোগ করুন।",
    NOT_ALLOWED: "এটা করার অনুমতি আপনার নেই।",
    NOT_FOUND: "এটা পাওয়া গেল না।",
    NOT_ENOUGH_BALANCE: "ব্যালেন্সে এত টাকা নেই। আগে রিচার্জ করুন।",
    PRICE_CHANGED: "এর মধ্যে তালিকা বা খরচ বদলেছে। নতুন হিসাবটা দেখে আবার শুরু করুন।",
    NOBODY_LEFT: "এই তালিকায় SMS পাঠানোর মতো কেউ নেই।",
    LISTS_FULL: "আর জায়গা নেই। পুরোনো একটা তালিকা মুছে আবার চেষ্টা করুন।",
    SMS_NOT_SENT: "SMS পাঠানো গেল না। একটু পরে আবার চেষ্টা করুন।",
    UNAVAILABLE: "সার্ভারের সাথে যোগাযোগ হচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
    OFFLINE: "ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।",
    SOMETHING_WRONG: "আমাদের দিকে একটা সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।",
  },
  en: {
    VALIDATION_FAILED: "Please check the marked fields.",
    BAD_REQUEST: "That did not reach us properly. Please try again.",
    NOT_LOGGED_IN: "Please log in first.",
    WRONG_LOGIN: "The number, email or password is not right. If your email is not confirmed yet, use your mobile number.",
    WRONG_CODE: "The code is not right.",
    CODE_EXPIRED: "This code no longer works. Send a new one.",
    STEP_EXPIRED: "Too much time has passed. Please start again.",
    LINK_EXPIRED: "This link no longer works. Ask for a new one.",
    WEAK_PASSWORD: "This password is easy to guess. Leave out your number, your email and well-known words.",
    EMAIL_TAKEN: "This email already belongs to another account.",
    PHONE_TAKEN: "This number already has an account. Please log in.",
    ALREADY_EXISTS: "This already exists.",
    ACCOUNT_LOCKED: "The code was wrong 5 times. Try again in 15 minutes.",
    TOO_MANY_TRIES: "Too many tries. Try again in {minutes} min.",
    ACCOUNT_SUSPENDED: "This account is suspended. Please contact us.",
    NOT_ALLOWED: "You are not allowed to do this.",
    NOT_FOUND: "We could not find this.",
    NOT_ENOUGH_BALANCE: "Your balance is too low. Please recharge first.",
    PRICE_CHANGED: "The list or the cost has changed. Look at the new cost and start again.",
    NOBODY_LEFT: "There is nobody in this list who can get an SMS.",
    LISTS_FULL: "There is no room left. Delete an old list and try again.",
    SMS_NOT_SENT: "The SMS could not be sent. Try again in a moment.",
    UNAVAILABLE: "We cannot reach our server. Try again in a moment.",
    OFFLINE: "Check your internet connection and try again.",
    SOMETHING_WRONG: "Something went wrong on our side. Try again in a moment.",
  },
});

export type ErrorsCopy = (typeof errorsCopy)["bn"];
export type ErrorCode = keyof ErrorsCopy;

export const isErrorCode = (value: unknown): value is ErrorCode => typeof value === "string" && Object.hasOwn(errorsCopy.bn, value);

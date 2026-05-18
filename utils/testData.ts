
export const USERS = {
  standard_user: {
    username: process.env.STANDARD_USER ?? "standard_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  locked_out_user: {
    username: process.env.LOCKED_OUT_USER ?? "locked_out_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  problem_user: {
    username: process.env.PROBLEM_USER ?? "problem_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  performance_glitch_user: {
    username: process.env.PERFORMANCE_GLITCH_USER ?? "performance_glitch_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  error_user: {
    username: process.env.ERROR_USER ?? "error_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  visual_user: {
    username: process.env.VISUAL_USER ?? "visual_user",
    password: process.env.PASSWORD ?? "secret_sauce",
  },
  incorrect_userpass: {
    username: process.env.INCORRECT_USERPASS ?? "standard_user",
    password: process.env.PASSWORD ?? "secret",
  },
} as const;

export const EXPECTED_URLS = {
  inventory: /inventory\.html/,
  cart: /cart\.html/,
  checkout_step_one: /checkout-step-one\.html/,
  checkout_step_two: /checkout-step-two\.html/,
  checkout_complete: /checkout-complete\.html/,
} as const;

export const ALREADYLOCKEDOUT_MESSAGES = {
  locked_out: "Epic sadface: Sorry, this user has been locked out.",
} as const;

export const INCORRECTPASSWORD_MESSAGES = {
  not_match: "Epic sadface: Username and password do not match any user in this service",
} as const;

export const CONFIRMATION_MESSAGE = "Thank you for your order!";

export function randomString(length: number = 6): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function randomPostalCode(digits: number = 5): string {
  let result = "";
  for (let i = 0; i < digits; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

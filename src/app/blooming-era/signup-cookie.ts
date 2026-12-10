/**
 * Name of the httpOnly cookie that remembers a sent sign-up form.
 * It holds the id of the visitor's row in discovery_call_requests, and
 * checkout refuses to start without a matching row.
 */
export const SIGNUP_COOKIE = "blooming_era_signup";

/** Keep the sign-up for 30 days, so people can come back and pay later. */
export const SIGNUP_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

import type { User } from "@supabase/supabase-js";
import type { AccountRole } from "@/lib/auth/roles";

/**
 * Local-only auth bypass for exploring the dashboard UI without Supabase.
 * Enabled when NEXT_PUBLIC_DEV_AUTH_BYPASS=true (never set in production).
 */
export function isDevAuthBypass(): boolean {
  return process.env.NEXT_PUBLIC_DEV_AUTH_BYPASS === "true";
}

export const DEV_BYPASS_ACCOUNT_ID = "00000000-0000-4000-8000-000000000001";
export const DEV_BYPASS_USER_ID = "00000000-0000-4000-8000-000000000002";
export const DEV_BYPASS_PROFILE_ID = "00000000-0000-4000-8000-000000000003";

export const DEV_BYPASS_ACCOUNT_ROLE: AccountRole = "owner";

export function createDevBypassUser(): User {
  const now = new Date().toISOString();
  return {
    id: DEV_BYPASS_USER_ID,
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: { full_name: "Dev Explorer" },
    aud: "authenticated",
    created_at: now,
    email: "dev@localhost",
    email_confirmed_at: now,
    phone: "",
    confirmed_at: now,
    last_sign_in_at: now,
    role: "authenticated",
    updated_at: now,
    identities: [],
    is_anonymous: false,
    factors: [],
  };
}

export function getDevBypassProfile() {
  return {
    id: DEV_BYPASS_PROFILE_ID,
    full_name: "Dev Explorer",
    email: "dev@localhost",
    avatar_url: null as string | null,
    role: "owner",
    beta_features: [] as string[],
    account_id: DEV_BYPASS_ACCOUNT_ID,
    account_role: DEV_BYPASS_ACCOUNT_ROLE,
  };
}

export function getDevBypassAccount() {
  return {
    id: DEV_BYPASS_ACCOUNT_ID,
    name: "Dev Workspace",
    default_currency: "USD",
  };
}

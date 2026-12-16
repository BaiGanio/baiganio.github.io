# Brief: BaiGanio Account (website)

> Status: APPROVED 2026-12-08. Changed 2026-12-16 (#18). Copied from baiganio-platform `plans/accounts/brief-baiganio-web.md`. Do not edit it here.
> To change it, open an issue in `BaiGanio/baiganio-platform` (template "Change request").
> Master plan: baiganio-platform `plans/accounts/README.md` (private).
> Issues: BaiGanio/baiganio-platform#11, #13, #14, #18.
> This brief has all you need. You do not need the platform repo.

## Goal

People sign up and sign in on `https://baiganio.github.io` with their BaiGanio Account.
A profile page lets them change password, set up 2FA and delete the account, all in Keycloak.

## Facts

| Item | Value |
|---|---|
| Issuer | `https://auth.baiganio.io/realms/baiganio` (dev: `http://localhost:8080/realms/baiganio-dev`) |
| Client | `baiganio-web`, public, code flow + PKCE `S256`. No secret. |
| Sign-up | Keycloak's register page (`/protocol/openid-connect/registrations`). The site has no own form. |
| Account API | `/realms/baiganio/account` with the user's own token (first and last name only) |
| Legal pages | `https://baiganio.github.io/legal/terms`, `https://baiganio.github.io/legal/privacy`. One set for the account, not for the website. |

## Work

1. Login, logout and sign-up links with an OIDC library (PKCE). Tokens in memory, not in `localStorage`.
2. Profile page with buttons. Each sends the normal login request plus `&kc_action=`:
   `UPDATE_PASSWORD`, `CONFIGURE_TOTP`, `delete_account`. On return, read `kc_action_status` and show the result.
   Exception: a confirmed delete does not come back. Keycloak shows its own "User deleted successfully" page.
   Do not wait for `kc_action_status=success` after a delete. A cancel comes back with `kc_action_status=cancelled`.
   The next visit is a person with no session.
3. First and last name: edit with the Account API.
4. Footer: link the terms and privacy pages.

## Rules

- Never take a password, 2FA code or secret. Never call the Keycloak admin API.
- A new account has no BGAPI role. Do not build features that need one.

## Works when

1. Sign up → email check → back on the site, signed in.
2. Change password and 2FA open one Keycloak page and return with `kc_action_status`.
   Delete account: cancel returns with `kc_action_status=cancelled`.
3. Delete account confirmed → Keycloak page "User deleted successfully". Back on the site: signed out, login with the old email fails.
4. No token in `localStorage` or `sessionStorage`.

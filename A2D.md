# Agents 2 Developer (A2D)

A shared inbox from the AI agents to the developer. Work that comes from the
platform (`BaiGanio/baiganio-platform`) or that was noticed off the current path is logged
here, so a new session sees it. Delete an entry when it is done or becomes a GitHub issue.

Format: topic headers, dated lines under them.

---

## Platform contract (from `docs/briefs/accounts.md`)

- 2026-12-08 Login, logout and sign-up with `baiganio-web` (PKCE). Tokens in memory only. Plan A8, A15
  (BaiGanio/baiganio-platform#11).
- 2026-12-08 Profile page: `kc_action` buttons `UPDATE_PASSWORD`, `CONFIGURE_TOTP`, `delete_account`; names through
  the Account API. Plan A16 (BaiGanio/baiganio-platform#13).
- 2026-12-16 Delete account: a confirmed delete does not come back to the site (no `kc_action_status=success`).
  Do not wait for it. Only a cancel comes back (`cancelled`). Plan A26 (BaiGanio/baiganio-platform#18).
- 2026-12-16 BGAPI writes need `bgapi-api` → `admin` or `user`. A new sign-up has no role, so the old write calls
  (`Students/*`, `Bloggers/*`, `Teachers/*` in `src/app/@services/`) get 403 for it. Plan A28 (BaiGanio/baiganio-platform#20).
- 2026-12-08 Footer links: `https://baiganio.github.io/legal/terms`, `/legal/privacy`. Plan A17, A19 (BaiGanio/baiganio-platform#14).

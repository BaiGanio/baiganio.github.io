# BaiGanio Web — Coding Task

> **Status:** draft v1 · **Owner:** Lyuben Kikov · **Last updated:** 2026-09-23
>
> This file is meant to be iterated on. Add to it, argue with it, cut from it.
> Section 9 and 10 are notes to send to other teams — they are part of the deliverable,
> not an afterthought.

---

## 1. What this is

Rebuild `baiganio.github.io` from scratch as a real, data-driven Angular
application backed by **BGAPI** and secured by **Keycloak**.

The shape is deliberately that of a take-home coding task, but calibrated far
above a normal one. A normal take-home is "CRUD one entity, add a test". This
one is "integrate three independently owned systems, on static hosting, with
real SSO, and make it fast".

It doubles as a build plan. Each checkpoint is shippable on its own and carries
a suggested commit message.

### Why rebuild instead of refactor

The current app cannot be evolved into the target without touching almost every
file. Concretely:

| Today | Problem |
|---|---|
| `src/app/@services/stored-courses.service.ts` | 65 lines of code, **421 KB on disk** — nine base64 JPEGs pasted into a TypeScript array. Every one ships in the JS bundle. |
| `src/app/@pages/account/login/login.component.ts:42-65` | `sendLoginRequest()` is entirely commented out. `submitLogin()` does `console.log('Login request:', { email, password })`. There is no auth. |
| `src/app/app.component.ts:12-30` | Constructor and `ngOnInit` are commented-out stubs referencing four services that do not exist. |
| `src/app/@pages/food-cost/food-cost.component.ts:16-157` | 140 lines of commented-out JavaScript inside a component class. |
| `src/app/@pages/account/register/register.component.ts` | An empty component behind a live route (`app.routes.ts:17`). |
| `src/app/app.config.ts:13` | `provideZoneChangeDetection` — zone.js based. |
| `src/app/@pages/bg-team/bg-team.component.ts:41-47` | Deprecated three-argument `subscribe()`; errors swallowed with `(error: any) => { }`. |
| No state management, no guards, no interceptors, no tests | — |

A rewrite is cheaper and the task is the point.

---

## 2. The three systems

All three are real and already running. Two of them belong to other teams.

```mermaid
flowchart LR
    browser["baiganio-web<br/>Angular SPA<br/>GitHub Pages"]
    keycloak["Keycloak<br/>realm: baiganio<br/>k3s on Pi 5"]
    api["BGAPI<br/>.NET 10<br/>k3s on Pi 5"]
    db[("SQL Server<br/>+ PostgreSQL")]

    browser -- "1. auth code + PKCE" --> keycloak
    keycloak -- "2. id + access token" --> browser
    browser -- "3. Bearer token" --> api
    api -. "4. validate issuer + aud + signature" .-> keycloak
    api <--> db
```

### 2.1 This repo — `baiganio.github.io`

Angular 21, standalone components, `@ngx-translate` for bg/en, Angular Material,
deployed to GitHub Pages as the **organisation page** (`baiganio.github.io`, no
path prefix). Data is hardcoded.

### 2.2 BGAPI — `/Users/lk/Projects/TeamKepler/BGAPI`

.NET 10 monolithic Web API. Relevant facts, verified in the source:

- **Default-deny authorization.** `ConfigureKeycloakAuthentication.cs:33-35` sets a
  `FallbackPolicy` requiring an authenticated user. Anything without an explicit
  `[AllowAnonymous]` needs a token.
- **Keycloak JWT bearer.** `ConfigureKeycloakAuthentication.cs:44-54` validates issuer,
  **audience**, lifetime and signing key. `NameClaimType = "preferred_username"`.
  `ClockSkew` 30 s.
- **Roles are flattened from the token.** `KeycloakRolesTransformation.cs:37` reads both
  `realm_access` and `resource_access.<Keycloak:AUDIENCE>` and turns them into
  `ClaimTypes.Role`, so `[Authorize(Roles = "admin")]` works.
- **Endpoints this app needs** (all under `/api/`):

| Endpoint | Auth | Source |
|---|---|---|
| `GET /api/Courses` | anonymous | `CoursesController.cs:53-55` |
| `GET /api/Courses/{id}` | anonymous | `CoursesController.cs:148-150` |
| `GET /api/Courses/ByUserId` | `admin,user` | `CoursesController.cs:37-39` |
| `POST /api/Courses/Create` | `admin` | `CoursesController.cs:272-274` |
| `PUT /api/Courses` | `admin` | `CoursesController.cs:314-316` |
| `DELETE /api/Courses` | `admin` | `CoursesController.cs:298-300` |
| `PATCH /api/Courses/UpdateCoursePicture` | `admin` | `CoursesController.cs:341-343` |
| `GET /api/Bloggers` | anonymous | `BloggersController.cs:38-40` |
| `GET /api/Bloggers/{id}` | anonymous | `BloggersController.cs:45-47` |
| `GET /api/Bloggers/GetByToken` | `user` | `BloggersController.cs:53-55` |
| `POST /api/Bloggers/Update` | `user` | `BloggersController.cs:62-64` |
| `GET /api/Articles` | anonymous | `ArticlesController.cs:52-54` |
| `GET /api/Articles/{id}` | anonymous | `ArticlesController.cs:67-69` |
| `GET /api/Articles/GetByTitle` | anonymous | `ArticlesController.cs:99-101` |
| `POST /api/Articles/Create` | `user` | `ArticlesController.cs:114-116` |
| `PUT /api/Articles` | `user` | `ArticlesController.cs:142-144` |
| `DELETE /api/Articles/{id}` | `user` | `ArticlesController.cs:184-186` |
| `GET /api/Geography/*` | authenticated | `GeographyController.cs:18` |

- **Courses, Bloggers and Articles are `[HideFromSwagger]`** (`CoursesController.cs:15`,
  `BloggersController.cs:16`, `ArticlesController.cs:17`). They are **not documented in
  Swagger**. See §9.
- **CORS** is configured in `ConfigureCors.cs:13-17` from `BAIGANIO:APP_URL`,
  `COMPANY_HOUSE:APP_URL`, and a literal `"https://baiganio.github.io/js4b"`.
  `AllowCredentials()` is commented out — correct for bearer tokens. See §9 for a
  defect found here.

### 2.3 Keycloak — `/Users/lk/Projects/BaiGanio/keycloak`

Realm `baiganio`, imported from `k8s/realm/baiganio-realm.json`. Verified facts:

- **Client `baiganio-web`** — this app's client.
  - `publicClient: true` → no client secret. Correct for a SPA.
  - `standardFlowEnabled: true` → authorization code flow.
  - `directAccessGrantsEnabled: false` → **the password grant is disabled.** A
    username/password form posting to Keycloak will not work. Redirect flow only.
  - Has an `oidc-audience-mapper` named `"bgapi-api audience"` adding `bgapi-api`
    to the token's `aud`. This is what lets BGAPI accept the SPA's token.
  - `redirectUris` and `webOrigins` are **unresolved placeholders**:
    `${BAIGANIO_REDIRECT_URI_PUBLIC}`, `${BAIGANIO_REDIRECT_URI_LOCAL}`,
    `${BAIGANIO_ORIGIN_PUBLIC}`, `${BAIGANIO_ORIGIN_LOCAL}`. See §10.
- **Roles.** There are **no realm roles at all** (`roles.realm` is empty). The three
  roles — `admin`, `user`, `viewer` — are **client roles on `bgapi-api`**. In the token
  they appear at `resource_access["bgapi-api"].roles`, **not** `realm_access.roles`.
  Reading the wrong claim is the single most likely way to get this wrong.
- **Seeded users.** Exactly one: `swagger@baiganio.io`, holding `bgapi-api: [viewer]`.
  There is **no seeded `admin` and no seeded `user`**. See §10.
- **Realm import is creation-only.** Per `keycloak/README.md`, a restart skips an
  existing realm; changes need an explicit reviewed migration. The frontend team
  cannot self-serve realm edits.

---

## 3. What to build

A public-facing site that becomes progressively more capable as you authenticate.

| Route | Access | What it does |
|---|---|---|
| `/` | anonymous | Landing page, i18n, featured courses |
| `/courses` | anonymous | Course list from `GET /api/Courses` |
| `/courses/:id` | anonymous | Course detail from `GET /api/Courses/{id}` |
| `/team` | anonymous | Bloggers from `GET /api/Bloggers` |
| `/articles` | anonymous | Article list |
| `/articles/:id` | anonymous | Article detail |
| `/articles/new` | role `user` | Create — `POST /api/Articles/Create` |
| `/articles/:id/edit` | role `user` | Edit — `PUT /api/Articles` |
| `/profile` | authenticated | Own blogger profile — `GET /api/Bloggers/GetByToken` |
| `/admin/courses` | role `admin` | Course CRUD |
| `/geography` | authenticated | Any authenticated user, incl. `viewer` |

The `viewer` role is deliberately in the table with nothing exclusive to it — see
the question in §10.

---

## 4. Hard requirements

These are what make this harder than a normal take-home. Each is non-negotiable
and each has a reason.

### R1 — Zoneless change detection

The app must run with `provideZonelessChangeDetection()`. `zone.js` must not be
in the bundle.

*Why it is hard:* every place that mutates state outside a signal stops
re-rendering. Third-party callbacks, `setTimeout`, and non-signal RxJS
subscriptions all surface. The current app's
`bg-team.component.ts:43` (`this.bloggers.push(response)` on a plain array) is
exactly the pattern that breaks.

### R2 — Authorization code flow with PKCE, no password grant

Login goes through a redirect to Keycloak. The SPA never sees a password.

*Why it is hard:* `directAccessGrantsEnabled: false` on `baiganio-web` means the
easy path is closed by configuration, not by convention. You must handle the full
round trip: state, nonce, code verifier, the return leg, and restoring the
route the user originally asked for.

### R3 — Roles from the right claim

Role checks must read `resource_access["bgapi-api"].roles`.

*Why it is hard:* `realm_access.roles` is the claim everyone reaches for first,
and in this realm it is empty. Code that reads it will compile, run, and silently
grant nobody anything.

### R4 — 401 and 403 must behave differently

- `401` → the token is missing or expired. Attempt a silent renew. If that fails,
  send the user to login, and return them to where they were.
- `403` → the token is valid but the role is wrong. Show a "you do not have
  access" state. **Never redirect to login.**

*Why it is hard:* conflating them produces an infinite login loop that only
appears for under-privileged users — that is, only for the `viewer` account,
which is the only seeded one.

### R5 — One build artifact, many environments

GitHub Pages serves a single static build. The same artifact must run against
local Keycloak/BGAPI and against the Pi cluster, with no rebuild.

*Why it is hard:* Angular's `environment.ts` files are compile-time. API base
URL, Keycloak issuer and client id must be fetched at runtime **before** the app
bootstraps, because the OIDC library needs the issuer at construction time.

### R6 — Performance budget, enforced in CI

- Initial bundle (transferred, gzipped): **≤ 250 KB**
- Largest Contentful Paint on a throttled 4G profile: **≤ 2.5 s**
- No image may be embedded as a data URI.

*Why it is hard:* the current app fails this by a wide margin —
`stored-courses.service.ts` alone is 421 KB of base64. Angular Material and
`@ngx-translate` are not free either. This forces real decisions about lazy
routes, deferred loading, and where images come from.

### R7 — i18n survives the login redirect

Language choice (bg/en) must persist across the full OIDC round trip, and
server-returned error messages must be localised too.

*Why it is hard:* the redirect to Keycloak destroys all in-memory state. Also,
BGAPI returns English messages; the SPA must map them to keys rather than render
them raw.

### R8 — E2E tests that log in for real

Playwright tests must authenticate against a real Keycloak instance, not a mock.

*Why it is hard:* a redirect to a different origin, a login form you do not own,
and a token with a one-hour life. Needs storage-state reuse and a strategy for
what happens when the seeded user's password changes.

### R9 — Accessibility

Keyboard-navigable throughout; visible focus; the language switch and the
authenticated/anonymous state announced to assistive technology.

### R10 — No secrets in the repo

`baiganio-web` is a public client and has no secret. If any step seems to need
one, that is a sign the flow is wrong.

---

## 5. Explicit non-goals

- **No SSR.** GitHub Pages is static hosting. Do not add `@angular/ssr`.
- **No changes to BGAPI or the Keycloak realm by this team.** Anything needed goes
  into §9 or §10 as a request.
- **No new backend.** If data is missing, that is a §9 note, not a Node server.
- **No component library swap.** Angular Material stays, unless R6 proves it cannot.
- **No ScroogeCorp** in v1. See Appendix A.

---

## 6. Decisions the candidate must make and defend

Not graded on which option is picked — graded on whether the reasoning holds.

| Decision | Options | What a good answer addresses |
|---|---|---|
| Token storage | in-memory · `sessionStorage` · `localStorage` · worker | XSS exposure vs surviving a refresh vs multi-tab |
| OIDC library | `angular-auth-oidc-client` · `oidc-client-ts` · hand-rolled | Maintenance, silent renew, iframe/third-party-cookie behaviour |
| State | signals only · NgRx SignalStore · NgRx Store · none | The app has thin state; justify anything beyond signals |
| Data fetching | `HttpClient` + signals · `httpResource` · `rxResource` | Cancellation, loading state, error surface |
| Caching | none · in-memory TTL · HTTP cache headers · SW | Courses are read-mostly and anonymous. What invalidates? |
| Route protection | `CanActivate` guards · resolvers · both | What the user sees during the check |
| Hiding vs disabling by role | hide · disable · show-and-explain | Discoverability vs confusion |

Record each as a short ADR in `docs/adr/`. Three to eight sentences each.

---

## 7. Checkpoints

One at a time. Each ends in a working, committed, shippable state. Do not start
the next until the acceptance boxes are ticked.

Each checkpoint has: **Requirement** (what) · **Why it is hard** (the trap) ·
**Acceptance** (how you know) · **Commit** (suggested message).

---

### CP0 — Baseline and decisions

**Requirement.** Record what exists today, measure it, and write the ADRs from §6
before writing application code.

**Why it is hard.** It is tempting to skip. Without a measured baseline, R6 has
nothing to compare against and the performance work becomes a guess.

**Acceptance**
- [ ] `docs/BASELINE.md` records current bundle size, LCP, and route count
- [ ] `docs/adr/` holds one ADR per row of §6
- [ ] Each ADR names the option rejected and why

**Commit:** `docs: record baseline measurements and architecture decisions`

---

### CP1 — Skeleton: zoneless, routed, lazy

**Requirement.** A new Angular app with `provideZonelessChangeDetection()`, every
feature route lazy-loaded, and a shell (header, language switch, footer). No data
yet — static placeholder content is fine.

**Why it is hard.** Zoneless must be chosen at the start. Retrofitting it later
means auditing every component. Also: Angular Material's ripples and overlays
need checking under zoneless.

**Acceptance**
- [ ] `zone.js` is absent from `package.json` and from the built bundle
- [ ] `ng build` produces a separate chunk per feature route
- [ ] Navigating between routes updates the view with no manual `detectChanges`
- [ ] Material dialog, snackbar and menu all still work

**Commit:** `feat: zoneless Angular shell with lazy feature routes`

---

### CP2 — Runtime configuration

**Requirement.** Load `/assets/config.json` before bootstrap. It supplies
`apiBaseUrl`, `keycloak.issuer`, `keycloak.clientId`. The build must not contain
any environment-specific URL.

**Why it is hard.** This is R5. The OIDC library needs the issuer when it is
constructed, which is before `APP_INITIALIZER` normally runs. The usual answer is
to fetch the config in `main.ts` and pass it into `bootstrapApplication`'s
providers — but then it is not injectable the normal way. Decide and document.

**Acceptance**
- [ ] `grep -r "baiganio.github.io\|localhost:" dist/` returns nothing from app code
- [ ] Editing `dist/assets/config.json` and reloading switches environments
- [ ] A missing or malformed `config.json` produces a readable error page, not a white screen
- [ ] `config.json` is not cached aggressively (check the `Cache-Control` you get from Pages)

**Commit:** `feat: load environment configuration at runtime`

---

### CP3 — Public data from BGAPI

**Requirement.** Courses, course detail, team and articles read from BGAPI. All
anonymous endpoints. Typed request/response models. A single place that turns
transport failures into user-facing state.

**Why it is hard.** These endpoints are `[HideFromSwagger]`, so there is no
generated contract — the models must be written by hand against the source, and
they will drift. Also, `GET /api/Courses` has no paging parameters
(`ICourseServiceManager.GetAllCoursesAsync()` takes none), so the client gets
everything. Decide what to do about that and raise it in §9.

**Acceptance**
- [ ] All four lists render live BGAPI data
- [ ] No `any` in the HTTP layer
- [ ] API down → a retryable error state, not a blank page
- [ ] Empty list → an empty state, distinct from the error state
- [ ] In-flight request cancelled on navigation away

**Commit:** `feat(courses,team,articles): read public data from BGAPI`

---

### CP4 — Performance: remove the base64, enforce the budget

**Requirement.** No data URIs. Images come from their source URL. Budgets from R6
enforced by `angular.json` and checked in CI.

**Why it is hard.** The commented-out sample data in `CoursesController.cs:53-100`
shows image URLs like `https://bgapi.blob.core.windows.net/images/courses/intro-c-sharp.jpg`.
Whether the **live** data carries those URLs is unverified — see §9. If it does
not, this checkpoint is blocked and needs a fallback (local `public/images/`
keyed by course id).

**Acceptance**
- [ ] `grep -r "data:image" src/` returns nothing
- [ ] Initial transferred bundle ≤ 250 KB gzipped
- [ ] `ng build` fails if a budget is exceeded
- [ ] CI fails on budget breach
- [ ] `NgOptimizedImage` used, with width/height set — no layout shift
- [ ] Below-the-fold images lazy-loaded

**Commit:** `perf: serve images from source URLs and enforce bundle budgets`

---

### CP5 — Login: authorization code + PKCE

**Requirement.** A login that redirects to Keycloak and comes back. Silent renew.
RP-initiated logout. Deep-link preservation.

**Why it is hard.** This is R2. Specific traps:
- `directAccessGrantsEnabled: false` — a password form is not an option.
- Silent renew via hidden iframe depends on third-party cookies, which modern
  browsers block. Refresh-token rotation is the alternative; decide which.
- The user asked for `/articles/5/edit`, got bounced to Keycloak, and must land
  back on `/articles/5/edit`, not `/`.
- Two tabs open, one logs out. What happens in the other?

**Acceptance**
- [ ] Login redirects to Keycloak and returns authenticated
- [ ] Page refresh keeps the session (or re-establishes it silently)
- [ ] Deep link is restored after login
- [ ] Token near expiry renews without user action
- [ ] Renew failure sends the user to login exactly once — no loop
- [ ] Logout clears local state **and** ends the Keycloak session
- [ ] No password is ever handled by this app
- [ ] The token storage choice matches its ADR

**Commit:** `feat(auth): OIDC authorization code flow with PKCE`

---

### CP6 — Roles, guards, and the 401/403 split

**Requirement.** Roles read from `resource_access["bgapi-api"].roles`. Route
guards per §3. An interceptor implementing R4.

**Why it is hard.** This is R3 and R4 together. Note that the **only** seeded user
holds `viewer`, so the under-privileged path is the default path during
development — a 403-to-login loop will be the first thing you hit, not an edge
case.

**Acceptance**
- [ ] Roles come from `resource_access["bgapi-api"].roles`
- [ ] `realm_access` is not read (it is empty in this realm)
- [ ] `/admin/courses` unreachable without `admin`
- [ ] `/articles/new` unreachable without `user`
- [ ] 401 → renew, then login if renew fails
- [ ] 403 → access-denied view, **no** redirect to login
- [ ] Logging in as the `viewer` user produces no redirect loop anywhere
- [ ] Actions the user cannot perform are hidden or disabled per the ADR, consistently

**Commit:** `feat(auth): role-based route guards and 401/403 handling`

---

### CP7 — Authenticated features

**Requirement.** Article create/edit/delete as `user`. Course CRUD as `admin`.
Own profile via `GET /api/Bloggers/GetByToken`.

**Why it is hard.** The write endpoints are undocumented and several have
**commented-out parameters** in the controller signatures —
`CoursesController.cs:274` reads `Create(/*[FromBody]CourseEntry entry*/)`, and
the same for `Update`, `Delete` and `UpdateCoursePicture`. It is not clear these
accept a body at all in their current state. Verify before building, and raise
it in §9.

**Acceptance**
- [ ] Create, edit and delete an article as a `user`
- [ ] Optimistic or pessimistic update — chosen and documented
- [ ] Server validation errors land on the right form field
- [ ] A failed write leaves the form recoverable, not wiped
- [ ] Admin course management works, or is blocked with a §9 note naming the blocker
- [ ] Profile loads from the token, not from a hardcoded id

**Commit:** `feat(articles,admin): authenticated write operations`

---

### CP8 — i18n end to end

**Requirement.** bg/en across every string, including server errors. Language
survives the OIDC redirect. `lang` attribute follows the choice.

**Why it is hard.** This is R7. The redirect to Keycloak wipes memory. Keycloak's
own login page has its own language — decide whether to pass `ui_locales`.
Server error strings must be mapped to keys rather than rendered raw.

**Acceptance**
- [ ] No hardcoded user-facing string in any template
- [ ] Switching language does not reload the app
- [ ] Choice survives a full login round trip
- [ ] `<html lang>` updates
- [ ] Server errors shown in the chosen language
- [ ] An unmapped server error degrades to something readable, not a blank or a key

**Commit:** `feat(i18n): full bg/en coverage including server errors`

---

### CP9 — Caching and staleness

**Requirement.** An explicit caching strategy for read-mostly anonymous data, with
a stated invalidation rule.

**Why it is hard.** "Cache forever" breaks admin edits. "Never cache" wastes the
fact that courses change monthly. The interesting case: an `admin` edits a course,
then views the public list. What do they see?

**Acceptance**
- [ ] Strategy documented in an ADR with its TTL or invalidation trigger
- [ ] A write by an admin invalidates the relevant cached read
- [ ] Cache does not leak authenticated data into anonymous views
- [ ] Hard reload always gets fresh data

**Commit:** `feat: cache read-mostly public data with explicit invalidation`

---

### CP10 — E2E through a real login

**Requirement.** Playwright suite covering: anonymous browsing, login, a
role-gated action, and a 403 path.

**Why it is hard.** This is R8. Cross-origin redirect to a login page you do not
control. Tokens expire. The seeded `viewer` user cannot exercise the `user` or
`admin` paths — see §10.

**Acceptance**
- [ ] Anonymous journey passes with no login
- [ ] Login test drives the real Keycloak form
- [ ] Storage state reused so later tests do not re-login
- [ ] A 403 path asserted explicitly
- [ ] Suite runs in CI against a known Keycloak instance
- [ ] Credentials come from CI secrets, never from the repo

**Commit:** `test(e2e): Playwright coverage through real Keycloak login`

---

### CP11 — CI/CD and deploy

**Requirement.** Build once, deploy to GitHub Pages. Same artifact runs locally.
Budgets and tests gate the deploy.

**Why it is hard.** Pages needs SPA deep-link handling — a direct hit on
`/courses/5` must not 404. The existing `src/404.html` hints at the usual
workaround; verify it actually works with the router.

**Acceptance**
- [ ] Push to `master` builds, tests, checks budgets, deploys
- [ ] A failing budget or test blocks the deploy
- [ ] Direct navigation to a deep link works on Pages
- [ ] The same `dist/` runs locally with a different `config.json`
- [ ] Deploy is repeatable and documented in the README

**Commit:** `ci: build, verify and deploy to GitHub Pages`

---

### CP12 — Hardening

**Requirement.** Accessibility pass, error boundaries, and the README a reviewer
can actually follow.

**Acceptance**
- [ ] Full keyboard navigation with visible focus
- [ ] Automated a11y check in CI, zero criticals
- [ ] An unexpected client error shows a recoverable state, not a white screen
- [ ] README gets a new machine running in under ten minutes
- [ ] Every §6 decision has its ADR

**Commit:** `chore: accessibility, error boundaries and reviewer documentation`

---

## 8. How this is assessed

If handed to a candidate, weight it like this.

| Area | Weight | What separates good from adequate |
|---|---|---|
| Auth correctness | 25% | The 401/403 split; the right role claim; no loop for `viewer` |
| Integration realism | 20% | Handles undocumented endpoints, missing paging, absent images without inventing a backend |
| Performance | 15% | Budget met and *enforced*, not just met once |
| Angular depth | 15% | Zoneless done properly; signals used where they help, not everywhere |
| Testing | 10% | E2E through a real login is worth more than many unit tests |
| Decisions | 10% | ADRs name the rejected option and the cost |
| Communication | 5% | §9 and §10 notes are specific and actionable |

**Automatic red flags**
- Roles read from `realm_access`
- A password field posting anywhere
- Any `data:image` in `src/`
- A client secret in the repo
- 403 causing a redirect to login
- Environment URLs baked into the build

---

## 9. Notes for the BGAPI team

Findings from reading the source. Grouped by whether they block this work. Each
states what was observed, where, and why it matters here — the decision on what
to do is yours.

### Blocking

**B1 — The production origin is not in the CORS allow-list, and one entry has a path.**

`ConfigureCors.cs:13-17` builds the origin list from `BAIGANIO:APP_URL`,
`COMPANY_HOUSE:APP_URL`, and the literal `"https://baiganio.github.io/js4b"`.

In `settings/applications.json:4-6`, `BAIGANIO:APP_URL` is `"http://localhost:5003"`.
The line `"APP_URL": "https://baiganio.github.io"` directly beneath it is
**commented out**.

Two consequences:
1. The deployed SPA's origin (`https://baiganio.github.io`) is not allowed. Every
   browser request from production will fail CORS preflight.
2. `"https://baiganio.github.io/js4b"` carries a **path**. A CORS origin is
   scheme + host + port only; the `Origin` header a browser sends never includes a
   path, so this entry can never match anything.

*Ask:* confirm the intended production origin list, and whether `http://localhost:4200`
(Angular dev server default) should be added alongside `:5003`. If the app keeps
port 5003 locally, say so and we will configure the dev server to match.

---

**B2 — Error responses are bare JSON strings, not a structured shape.**

`ExceptionHandlingMiddleware.cs:33-41` writes, for 401 and 403 respectively:

```json
"You are not authorized to access this resource!"
"Your claims are insufficient for accessing the resource!"
```

and at `:49-53`, a 400 writes `exception.Message` the same way.

This is a JSON string, not an object. There is no error code, no field name, no
correlation id.

Two problems for this app:
- **R7 (i18n).** We must show errors in Bulgarian. Matching on English prose is
  brittle — a wording change silently breaks the translation.
- **CP7 (form validation).** Without a field name we cannot attach a validation
  error to the input that caused it.

*Ask:* is there appetite for a structured error body — RFC 7807 `ProblemDetails`,
or at minimum `{ "code": "...", "message": "...", "field": "..." }`? If not, we
will map on HTTP status only and show generic messages; please confirm that is
acceptable so we do not build against prose.

---

**B3 — The Courses write endpoints appear to take no request body.**

In `CoursesController.cs` the parameters are commented out:

- `:274` — `Create(/*[FromBody]CourseEntry entry*/)`
- `:316` — `Update(/*[FromBody]UpdateCourseEntry entry*/)`
- `:300` — `Delete(/*[FromBody]DeleteCourseEntry entry*/)`
- `:343` — `UpdateCoursePicture(/*[FromBody] CoursePictureEntry entry*/)`

As written these accept nothing. CP7's admin course management cannot be built
against them.

*Ask:* are these intended to be live? If yes, what is the contract? If they are
work in progress, say so and we will scope CP7 to Articles only (whose write
endpoints — `ArticlesController.cs:116`, `:144`, `:186` — do take bodies) and
treat admin course management as a later increment.

---

**B4 — Do live course records carry an image URL?**

The commented-out sample in `CoursesController.cs:53-100` shows values like
`https://bgapi.blob.core.windows.net/images/courses/intro-c-sharp.jpg`, which
suggests images live in Azure Blob Storage and are referenced by URL.

**I could not verify what the live data returns** — I read the source, not a
response from a running instance.

This matters because R6 forbids data URIs, and the current site works around the
absence of image URLs by pasting base64 into
`stored-courses.service.ts` (421 KB in the bundle).

*Ask:* does `GET /api/Courses` return an image URL today, and under what field
name? If not, we will ship placeholder images from `public/images/` keyed by
course id and revisit.

### Non-blocking, but it shapes the design

**B5 — Courses, Bloggers and Articles are hidden from Swagger.**

`CoursesController.cs:15`, `BloggersController.cs:16`, `ArticlesController.cs:17`
all carry `[HideFromSwagger]`. These are the three domains this app is built on,
so there is no generated contract to work from — the TypeScript models will be
hand-written against controller source and will drift.

*Ask:* could these be exposed in Swagger, or an OpenAPI document published for
them separately? Failing that, a short contract note per endpoint would do.

---

**B6 — The list endpoints have no paging, filtering or sorting.**

`ICourseServiceManager.GetAllCoursesAsync()` takes no parameters, and
`CoursesController.cs:53-55` exposes it directly. Same shape for Bloggers and
Articles.

Today the dataset is small, so this is survivable. It caps how far the app can
grow, and it means the client must hold everything in memory.

*Ask:* is paging on the roadmap? If so we will design the list components around
a paged contract now rather than retrofit. A `?page=&pageSize=&search=` shape
would be enough.

---

**B7 — Cache headers on the read-mostly endpoints.**

CP9 needs a caching story for courses, bloggers and articles. If BGAPI emitted
`ETag` and `Cache-Control`, we could use the browser's HTTP cache rather than
building an in-memory one.

*Ask:* any objection to adding `ETag` support on the anonymous GETs?

### Questions

**B8 — What is a user's role on first login?**

`GET /api/Bloggers/GetByToken` requires role `user` (`BloggersController.cs:53-54`).
A person who authenticates through Keycloak for the first time may hold no
`bgapi-api` roles at all.

What should the SPA show them — an empty profile, a "request access" state, or is
role assignment expected to happen out of band before first login?

**B9 — Is `Geography` intended to be authenticated-only?**

`GeographyController.cs:18` has a class-level `[Authorize]` with no
`[AllowAnonymous]` on the read methods, so under the default-deny policy every
geography read needs a token. Deliberate?

---

## 10. Notes for the Keycloak team

Same format. Realm import is creation-only per `keycloak/README.md`, so none of
these can be changed by the frontend team.

### Blocking

**K1 — `baiganio-web` redirect URIs and web origins are unresolved placeholders.**

In `k8s/realm/baiganio-realm.json`, the `baiganio-web` client has:

```
redirectUris: ["${BAIGANIO_REDIRECT_URI_PUBLIC}", "${BAIGANIO_REDIRECT_URI_LOCAL}"]
webOrigins:   ["${BAIGANIO_ORIGIN_PUBLIC}", "${BAIGANIO_ORIGIN_LOCAL}"]
```

*Ask:* what do these resolve to in the deployed realm? Specifically, do they cover:

| Purpose | Value needed |
|---|---|
| Redirect, production | `https://baiganio.github.io/*` |
| Redirect, local dev | `http://localhost:4200/*` |
| Post-logout redirect, production | `https://baiganio.github.io/` |
| Post-logout redirect, local dev | `http://localhost:4200/` |
| Web origin, production | `https://baiganio.github.io` |
| Web origin, local dev | `http://localhost:4200` |

Note that **post-logout redirect URIs are configured separately** from login
redirect URIs in recent Keycloak versions. If only the login ones are set, RP-initiated
logout (CP5) will fail.

---

**K2 — There is no seeded `admin` or `user` account.**

The realm seeds exactly one user: `swagger@baiganio.io`, holding
`bgapi-api: ["viewer"]`.

This app needs all three roles to build and test §3's route table, and CP10's E2E
suite needs stable credentials per role.

*Ask:* can the realm seed three test users — one `viewer`, one `user`, one `admin`?
If test users should not live in the committed realm file, what is the intended
way to provision them per environment?

Related: with only a `viewer` account available, the 403 path (R4) is the *default*
path during development. That is actually useful for catching redirect loops early,
but it blocks everything in CP7.

### Non-blocking

**K3 — Please confirm `fullScopeAllowed` on `baiganio-web`.**

The client JSON does not set `fullScopeAllowed` explicitly, and defines no client
scopes. The audience mapper (`"bgapi-api audience"`, `oidc-audience-mapper`) is
present, so `aud` should contain `bgapi-api` — which is what BGAPI validates
(`ConfigureKeycloakAuthentication.cs:48-49`).

What is not explicit is whether the access token will carry
`resource_access["bgapi-api"].roles`. That depends on full scope being on, or on
a client-roles mapper being in scope.

*Ask:* confirm that a token issued to `baiganio-web` contains
`resource_access["bgapi-api"].roles`, and consider pinning `fullScopeAllowed`
explicitly in the realm file so it does not depend on a Keycloak default.

This is R3. If the claim is absent, every role check in the app returns nothing
and the failure is silent.

---

**K4 — Silent renew strategy.**

Hidden-iframe silent renew depends on third-party cookies, which Safari blocks
today and Chrome is phasing out. The alternative is refresh-token rotation for
public clients.

*Ask:* is refresh-token rotation enabled for `baiganio-web`, and what are the
access-token and refresh-token lifetimes? These numbers drive CP5's renew logic
and CP10's E2E storage-state reuse.

---

**K5 — `ui_locales` on the login redirect.**

R7 requires the language choice to survive the round trip. Passing
`ui_locales=bg` would make Keycloak's own login page match.

*Ask:* does the realm have Bulgarian enabled as a supported locale, and is the
login theme localised?

### Questions

**K6 — What is the `viewer` role for?**

The realm defines `admin`, `user` and `viewer` as client roles on `bgapi-api`.
Reading the BGAPI controllers, `admin` and `user` appear in `[Authorize(Roles = ...)]`
attributes, but I found **no endpoint gated on `viewer`**.

Since `viewer` is the only seeded account's role, it is the one we will develop
against most. What is it meant to permit — read-only access to everything
authenticated, or something narrower?

**K7 — Account self-service.**

The current site has `/register` and `/forgotten-password` routes
(`app.routes.ts:17-18`), both pointing at empty or stub components.

Should the rebuilt app link to Keycloak's own registration and password-reset
pages, or are those flows out of scope? If in scope, registration and "forgot
password" need enabling on the realm's login settings.

---

## 11. What I could not verify

Stated plainly so nobody builds on a guess.

- **What the live BGAPI actually returns.** Every endpoint fact here comes from
  reading controller source. I did not call a running instance. Response shapes,
  field names and whether image URLs are populated are all unconfirmed. See B4.
- **The deployed realm.** `k8s/realm/baiganio-realm.json` is the committed source,
  but the README says import is creation-only, so the *running* realm may have
  drifted from the file. Every K-item should be checked against the live realm.
- **Whether `src/404.html` works for SPA deep links on Pages.** The file exists;
  I did not test it against the router.
- **Current bundle size and LCP.** I did not run a build. CP0 exists to measure them.
- **Which Keycloak version is deployed.** Post-logout redirect URI handling and
  refresh-token rotation defaults both changed across versions.

---

## Appendix A — ScroogeCorp as a later module

Not in v1. Recorded here so it can be picked up as its own iteration.

BGAPI already contains a complete trade-finance bounded context, and it is by far
the richest domain available:

| Piece | Where |
|---|---|
| Aggregate + value objects | `Core/BGAPI.Domain/ScroogeCorp/` — `FinancingRequest`, `Money`, `Iban`, `IntakeDocument`, `DocumentReference` |
| Commands | `CreateFinancingRequest`, `ApproveFinancingRequest`, `RejectFinancingRequest`, `UploadTradeDocument` |
| Query side | `GetFinancingRequest`, read via Dapper |
| Pipeline | MediatR `ValidationBehavior` (FluentValidation) + `LoggingBehavior` |
| Persistence | PostgreSQL 16, own `ScroogeCorpDbContext` and migration history |
| Document handling | File-system intake, plus text and vision extractors (regex + Aperio VLM) |
| Existing UI | Svelte 4 + TypeScript + Vite, at `UI/ScroogeCorp` |
| Tests | xUnit unit tests, plus Testcontainers integration tests |
| Endpoint | `GET /api/scrooge-corp/financing-requests/{id}` |

**Why it is attractive as a second module**

- A real state machine (created → approved / rejected) rather than CRUD.
- Money and IBAN as value objects — formatting, rounding and validation on the client.
- File upload feeding an extraction step, then a human review screen. That is a
  genuinely hard UI: async work, partial results, confidence, correction.
- A reference implementation already exists in Svelte, so the Angular version can
  be compared against it rather than judged in a vacuum.

**Why it is not in v1**

- It pulls in a second database engine, file storage and an ML extraction step.
- The current task already spans three systems; adding a fourth concern makes the
  auth and performance work harder to assess in isolation.
- Its API surface needs its own §9-style review before anything is promised.

**Suggested shape when it is picked up**

A separate document, `CODING-TASK-SCROOGECORP.md`, reusing this file's §9/§10
pattern. It would slot in as a lazy-loaded route group at `/financing`, reusing
CP2's runtime config, CP5's auth and CP6's role guards — which is a good argument
for getting those right first.

---

## Appendix B — Iteration log

Append here as the task changes. Keep entries short.

| Date | Change | Reason |
|---|---|---|
| 2026-09-23 | v1 drafted | Initial scope: portfolio rebuilt on BGAPI + Keycloak. ScroogeCorp deferred to Appendix A. |

### Open questions for the next pass

- [ ] Should `/food-cost` survive the rebuild? It is currently 140 lines of
      commented-out JavaScript in `food-cost.component.ts:16-157` and does nothing.
      There is a separate `food-cost` project at `/Users/lk/Projects/BaiGanio/food-cost`
      that was not reviewed for this document.
- [ ] Is a time box wanted? If this is handed to a candidate, CP0–CP12 is far more
      than a weekend. A realistic take-home would be CP0–CP6 plus one of CP7–CP11.
- [ ] Should the existing `i18n` files (`public/i18n/bg.json`, `public/i18n/en.json`)
      carry over, or be rewritten alongside the new component tree?
- [ ] Does `cosmic-origins-web` (the fourth realm client) share anything with this
      app that should be extracted rather than duplicated?

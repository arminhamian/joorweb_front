# Unified Login

**Document status: Needs Review.** This label is not an approval.

This is the page record for Unified Login. It is one page. Platform Admin Login and Store Admin Login are two contexts of that page. They are one implementation.

The product decision in this file is the automatic context rule and the two definite examples below. The context configuration contract is **Proposed**. Fields whose final value is unset are **Open**. This file does not mark those fields Approved. It does not add a semantic token, and it does not change catalog status in [components.md](../design-system/components.md).

The current screen lives in the root Vite package `joorweb`. The approved application tree in [project-structure.md](../architecture/project-structure.md) still has four applications. This page is not a fifth application. `apps/website` does not contain it. `applications/website.md` records that absence for the Company Website. This file does not edit that record.

The panel-login palette stays the historical reference in [colors.md](../design-system/colors.md) section 11 and [frontend-architecture.md](../architecture/frontend-architecture.md) section 2.5: page `#F5F6FA`, card `#FFFFFF`, text `#1E293B`, gradient `#6366F1` → `#4F46E5` → `#7C3AED`. Those hexes are limited to this login. They are not semantic tokens. This file does not map them.

## Page inventory

| Record | Value |
|---|---|
| Page | Unified Login |
| Contexts | Platform Admin Login, Store Admin Login |
| Implementations | One |
| Current component | `src/components/PanelLogin/PanelLogin.tsx` |
| Current route module | `src/login/route.ts` |
| Resolver | `src/login/resolveLoginContext.ts` |
| Production registry | `src/login/loginContextRegistry.ts` |
| Development setting | `src/login/developmentLoginSetting.ts` |
| Current app | Root package `joorweb`, Vite, script `pnpm dev` |
| Dev URL | `http://localhost:5173/login` |
| Platform Admin address | Hostname `panel.joorweb.com`, path `/` |
| Store Admin address | Hostname is that store's domain. Path example `/admin` |
| Dev host and production hosts | Separate. `localhost` is not `panel.joorweb.com` and is not a store domain |

`LoginPage.tsx` is not mounted. The mounted page is `PanelLogin`.

## A. Product definition

Unified Login is the shared sign-in page. The request address selects the context. The page has no panel picker. The person does not choose Platform Admin or Store Admin on the form.

A context supplies the title, branding, logo, auth endpoint, redirect, and required permissions when those values exist. Shared controls render what they are given. They do not read the hostname and they do not branch on panel type.

Two contexts are definite examples:

| Context | Hostname | Path |
|---|---|---|
| Platform Admin | `panel.joorweb.com` | `/` |
| Store Admin | The store's own domain | `/admin` is the current example |

The Store Admin path example is not a finished pattern. Section H leaves the exact pattern open. A sample store hostname is not a registry row and is not written here.

Platform Admin is the platform host and the path `/`. It does not take its identity from a store domain.

The current component still shows one fixed store sample: brand `فروشگاه نمونه`, title `ورود | فروشگاه نمونه`, and the copy in `src/panel-login/copy.ts`. That copy is the current screen. It is not the Platform Admin brand and it is not a store's brand.

## B. Login context resolution

Resolution reads the registry and the request address. It runs before the form is submitted. It does not read the username or the password.

### Registry

The registry is the list of context rows in section C. A row is eligible when its status allows use. The status values themselves are Open. No row in this file is Approved.

### Normalization before match

1. Take the hostname and the path. Drop the query string and the fragment before matching.
2. Compare hostnames without regard to letter case. One trailing dot on the hostname is ignored.
3. Treat a path with a trailing slash as the same path as that path without the slash. The path `/` stays `/`.

The recorded production examples have no port. Whether a port on a production hostname is part of the match is Open.

### Precision and priority

A row matches when its hostname and its path agree with the normalized request.

Until a path-pattern syntax exists, agreement means the exact path. The Store Admin example path is `/admin`. A longer path is not a match against that example.

The successful result is exactly one row. There is no "first row wins" rule and no "longest prefix wins" rule. Those rules would hide an overlap.

### Unknown host

Zero rows match the hostname. Resolution stops. The page does not sign anyone in. It does not substitute Platform Admin, Store Admin, the dev page, or the empty `loginDomain` string.

### Unknown path

The hostname may exist on another row, and the path still fails. `panel.joorweb.com` with a path other than `/` does not become Store Admin. A store domain with a path other than that store's path does not become Platform Admin. Resolution stops. Phase 1 reports that stop as `invalid`, a different status from an unknown host.

### Multiple matches

Two or more rows match the same normalized hostname and path. Resolution stops. It does not pick one.

### No unsafe fallback

A missing row, an ambiguous row, a dev host, and a failed registry read all stop. They do not create a session and they do not submit credentials.

`localhost` and `127.0.0.1` are dev hosts. Phase 1 excludes them before the production registry is consulted. The current dev URL is how the root Vite app mounts the current component. It is not a production context, and it does not default to Platform Admin. The explicit development setting is recorded under Phase 1.

## Phase 1 resolver

Phase 1 is in the code. It resolves context and gates submit. The auth URL is unchanged. **Needs Review.** The panel session key is `joorweb.panel.session.v1` in `localStorage`. A valid value restores the panel. When the panel router is mounted, that panel is `/dashboard`, as section F records. This sentence does not approve the document.

`resolveLoginContext` reads one address and one registry. `PanelLogin` calls it and treats only `status === 'success'` as a valid context. Any other status does not mount the form. `submitPanelLogin` returns before `fetch` unless `domainForLogin` returns a domain. That is the gate.

The result fields are `status`, `areaCode`, `hostname`, `pathname`, `reason`, and `authDomain`. `authDomain` is `panel.joorweb.com` for Platform Admin, the store hostname for a real store row, and `null` when the attempt must not fetch.

| Status | Reason | When |
|---|---|---|
| `success` | `matched` | Exactly one row matches. `areaCode` is that row's code |
| `unknown` | `unknown-hostname` | No production row has this hostname. `areaCode` is null |
| `invalid` | `invalid-path` | The hostname is known and the path matches no row. `areaCode` is null |
| `ambiguous` | `ambiguous-match` | Two or more rows match the same hostname and path. `areaCode` is null |

The production registry has one row: hostname `panel.joorweb.com`, path `/`, area code `platform_panel`. There is no Store Admin row. A sample store hostname is not registered.

Hostname match is case-insensitive and ignores one trailing dot. Path match is exact after removing trailing slashes. `/` stays `/`. The query string and the hash are not read. A production row does not include a port. The URL hostname, which has no port, is what phase 1 compares. A separate production port rule remains Open.

`http://localhost:5173/login` succeeds only when the caller passes `developmentLoginSetting`: hostname `localhost`, port `5173`, path `/login`, area code `platform_panel`. `PanelLogin` passes that object only when `import.meta.env.DEV` is true. The production bundle does not contain that setting. `127.0.0.1` has no setting, so it stays `unknown`. A registry row on `localhost` or `127.0.0.1` is ignored.

`https://panel.joorweb.com/` is `success`. `https://panel.joorweb.com/login` is `invalid`. Phase 2 routes from that result. The hash is not a second way in.

Checks live in `checks/login-context/resolveLoginContext.test.ts` and run with Node's built-in test runner. The repo has no test framework package.

## C. Context configuration

**Proposed** contract. Each field below is the name the registry would hold. A value is filled only where this file already has a definite example. Every other value is **Open**.

| Field | Role | Set in this file | Open |
|---|---|---|---|
| id | Stable row identity | Unset | Yes |
| type | Which context this row is | Platform Admin; Store Admin | The allowed set beyond these two names |
| hostname | Host that selects the row | Platform Admin: `panel.joorweb.com`. Store Admin: the store's domain | How a real store domain is registered and verified. Dedicated domain, subdomain, or both |
| path pattern | Path that selects the row | Platform Admin example: `/`. Store Admin example: `/admin` | Exact Store Admin pattern. Pattern syntax. Nested paths |
| title | Document title and heading copy | Unset | Yes |
| branding | Name and supporting line the page shows | Unset | Yes |
| logo | Mark the page shows | Unset | Yes |
| auth endpoint | Where the sign-in request goes for this context | Unset | Yes, per context |
| redirect | Where a confirmed sign-in goes | Unset | Yes, per context |
| required permissions | What the page may show after sign-in | Unset | Yes. Display only. [frontend-rules.md](../frontend-rules.md) section 10.3 |
| status | Whether the row may be used | Unset | Yes |

The page receives the resolved row. It displays `title`, `branding`, and `logo` from that row. Empty branding does not switch the person to another row. What the page shows while those fields are empty is Open.

Shared components receive strings, field state, and handlers. They do not receive a hostname and they do not receive a panel type for the purpose of detecting where the request came from.

## D. Authentication flow

Target flow. The resolver, the one existing POST, and the panel session write are in the code. `platformPanelRoute()` still returns `null`. A valid `localStorage` session restores the panel inside `PanelLogin`. That is not a route of `apps/admin`. The session fact is [../api/token-and-session-lifecycle.md](../api/token-and-session-lifecycle.md). **Needs Review.**

```text
request address
  -> normalize hostname and path
  -> ignore query and hash
  -> dev host? stop before the production registry
  -> registry
       0 rows     -> stop
       2 or more  -> stop
       1 row      -> context
  -> one login page renders that context's title, branding, and logo
  -> person submits username and password
  -> empty username or password stays on the page with a field message
  -> otherwise the page calls that context's auth endpoint
  -> failure stays on the page with the error for that attempt
  -> success stores a session only inside that context's session boundary
  -> success redirects to that context's destination
```

A second auth endpoint was not added. The session cookie boundary and the panel destination stay Open. The body below is the current call, not a new payload shape.

`readAppRoute` mounts `PanelLogin` only for `success`. It does not treat `#login` as a login view. An `unknown`, `invalid`, or `ambiguous` context does not render the form and `submitPanelLogin` returns before `fetch`.

```text
success context
  -> PanelLogin
  -> runLoginSubmit
       gate already claimed, or allowSubmit is false
         -> blocked, no request
       empty username, empty password, or both
         -> field message
         -> aria-invalid and aria-describedby only on the empty fields
         -> no request
       domainForLogin returns null
         -> "این نشانی اجازهٔ ورود ندارد."
         -> no request
       otherwise
         -> Button loading, aria-busy, button stays enabled
         -> authLogin on the central client
            POST {baseUrl}/api/v1/auth/login
            body { domain, username, password }
            domain is the open page hostname, trimmed and lowercased
            protocol, /login, and the query string are not part of domain
            an empty hostname does not invent a host and does not fetch
            username is sent unchanged
            password is not trimmed
            no Authorization header
         -> HTTP error, invalid response, network, timeout, or abort
            -> a Persian message that does not include the password or token
            -> loading ends
            -> no storage write
         -> valid 200 and a selected area
            -> the password is not stored
            -> localStorage key joorweb.panel.session.v1 stores token,
               token_type, expires_at, username, user, and the selected area
            -> the token is not placed in the URL or in the form text
            -> a valid session restores the panel after refresh
            -> loading ends
            -> platformPanelRoute() stays null
            -> the marketing landing is not shown
```

`src/panel-login/loginDomain.ts` still exports `loginDomain` as `''`. That string is not the request domain. The body `domain` is the hostname of the open page. `https://panel.joorweb.com/` sends `panel.joorweb.com`. `http://localhost:5173/login` sends `localhost`. A store page sends that page's hostname, not a path or query.

Store Admin sends a hostname only when the registry row that matched is not `platform_panel`, the hostname is not empty, and the hostname is not `panel.joorweb.com` or a development host. The production registry has no store row. No `/admin` pattern was added. A missing store row does not fall back to `panel.joorweb.com` and does not call `fetch`.

`src/panel-login/login.ts` calls `authLogin` and does not keep a second `fetch`. The field contract is [../api/auth-login.md](../api/auth-login.md). The old `https://apiv2.joorweb.com/api/v1/auth/login` call is no longer used.

## E. Security requirements

These are the requirements this product decision states for the page.

1. Context comes from the hostname and the path. The page has no manual panel picker.
2. One shared page resolves that context from the request address.
3. An unknown host stops. It does not fall back to another context.
4. An unknown path stops. It does not fall back to another context.
5. More than one match stops. It does not fall back to another context.
6. The query string and the hash do not change the context.
7. A dev host is separate from production. `localhost` does not count as `panel.joorweb.com` or as a store domain.
8. Hostname case and a trailing slash are normalized in section B so they do not select a second context.
9. Shared components do not depend on panel type or on hostname detection.
10. A stopped resolution does not submit credentials and does not write a session.

[frontend-rules.md](../frontend-rules.md) section 10 already applies. This file does not add an authentication mechanism and does not approve one. Frontend permissions remain display. Backend authorization remains the security boundary. Secrets stay out of frontend code. User input is validated. API data is untrusted.

**Needs Review.** A successful login writes the panel session to `localStorage` key `joorweb.panel.session.v1`. It does not write `sessionStorage`. The password is not stored. An expired or invalid value is cleared. HTTP 401 clears that session. BFF and cookies are not this session. The record is [../api/token-and-session-lifecycle.md](../api/token-and-session-lifecycle.md).

## F. Routing and URL resolution

Production context paths and the current dev route are different addresses.

| Address | What it is |
|---|---|
| `https://panel.joorweb.com/` | Platform Admin login. `readAppRoute` returns `login` and mounts `PanelLogin`. The landing is not shown at this address |
| `https://panel.joorweb.com/login` | Invalid path. The view is `unavailable`. The login form is not rendered. The message is `این مسیر برای این نشانی ورود نیست.` |
| `https://<store-domain>/admin` | Store Admin context example, once that store's domain is a real row. No row is registered, so this is not a login |
| `http://localhost:5173/login` | Development login. The app passes `developmentLoginSetting` when `import.meta.env.DEV` is true, and `readAppRoute` returns `login` |
| Any unknown hostname | `landing`. It is not Platform Admin and it does not render the login form |
| Invalid or ambiguous context | `unavailable`. No form, no submit, and no session read |

Exact path is the match until a pattern syntax is decided. `/admin` matches the Store Admin example. `/admin/orders` does not match that example. A pattern that would also match an exact row, or another pattern, is an overlap. An overlap is a multiple-match failure, not a second successful context.

The query string may carry data the page already understands for other reasons. It does not select Platform Admin or Store Admin. The fragment does not select a context. `readAppRoute` calls `resolveLoginContext` and does not treat `#login` as a login view. `https://panel.joorweb.com/login#login` stays `unavailable`.

Phase 2 is the route. `success` renders `PanelLogin`. `unknown` keeps the landing. `invalid` and `ambiguous` render `LoginUnavailable` with the message for that reason and do not mount the form. That page sets the document title to `ورود | نشانی نامعتبر`, paints its own light background, and contains no form. It does not become Platform Admin. `openLogin` reads the route again after navigation, so a click cannot force the form onto an invalid address. A token does not call `goToLanding`. `platformPanelRoute()` is `null`: `apps/admin` is a separate Vite app whose shell path is `/` on port 5174, and that path is not a route of this login app. Query-string redirects are not followed.

The landing header still links to `/login`. On the development host that path is the login page. On `panel.joorweb.com` that path is the unavailable view. The valid Platform Admin login page on that host is `/`.

**Needs Review.** After a successful platform login the panel is one SPA shell. The browser goes to `/dashboard`. The stores list is `/dashboard/stores`. A store is `/dashboard/stores/:storeId`, and the id stays a string. Back and forward are the browser history. Refresh of an internal path opens that page. The sidebar stays mounted. A forbidden path uses the current permission resolution and does not open the page. Later panel pages get their own route. This paragraph does not change the login-context match above and it does not approve the document.

`localhost` and `127.0.0.1` never match a production row. The current dev server is port `5173` on the root Vite app. Port `3100` is the Company Website app and is not this page.

Trailing-slash folding and case-insensitive hostnames are the normalization in section B. They keep `/admin` and `/admin/` on one row, and they keep `Panel.Joorweb.com` on the Platform Admin row. They do not invent a new row.

## G. Shared composition

The page is a composition. The current tree is `PanelLogin`, then `PanelAuthCard` and `PanelShowcase`. `PanelPasswordForm` imports `Button`, `FormField`, `TextInput`, and `PasswordInput` from `@joorweb/shared-ui`. The form has one `h1`, two fields, one error `span` with `role="alert"`, and a submit `Button` with `weight="primary"`. Loading passes `loading` so the button sets `aria-busy` and is not `disabled`. The form gate blocks a second submit. Enter still submits because the button type is `submit`. `visibilityToggle` is on. The secret starts hidden. `showName` and `hideName` name the two states, and the icons are the proposed names `eye` and `eye-off`. Username sets `autoCapitalize="none"`. Branding on the current screen is the fixed copy module, not a resolved context.

Variable look and copy follow the section C contract: `title`, `branding`, and `logo` come from the resolved row when those fields exist. Detection of the host stays in the resolver, which is not a shared component.

The catalog in [components.md](../design-system/components.md) was checked for this page. No row was added. No status was changed. Proposed, Open, and Needs Review stay as they are. None of these rows is Approved. The page imports `@joorweb/shared-ui` for Text Input, Password Input, Form Field, and Button. It does not change those components.

| Login piece | Catalog name | Spec | Design | Implementation | Used on this page |
|---|---|---|---|---|---|
| Username field | Text Input | [text-input.md](../design-system/component-specs/foundations/text-input.md) section 20 | Proposed. Needs Review. Login CSS is a page source. The contract size is `md` at 52px. | `type` is `text`, `email`, `tel`, `url`, or `search`. No label inside the control. `number` stays Open. | Yes. `autoCapitalize="none"`. Page class `panel-input`. |
| Password field | Password Input | [password-input.md](../design-system/component-specs/forms/password-input.md) section 19 | Proposed. Needs Review. The row is already in the catalog. | The control has no `type` prop. `visibilityToggle` defaults to false. | Yes. `visibilityToggle` is on. The Password Input source is unchanged. |
| Password visibility | Icon Button | [icon-button.md](../design-system/component-specs/foundations/icon-button.md) | Proposed. Needs Review. The icon name and glyph stay Open. Switch is not this toggle. | Icon Button exists. Password Input renders it when the toggle is on. | Yes. Names are `showName` and `hideName`. Icons are `eye` and `eye-off`. Login CSS paints those names. |
| Submit | Button | [button.md](../design-system/component-specs/foundations/button.md) section 20 | Proposed. Needs Review. The login gradient is a page source. The visual prop is `weight`. | Structural code exists. No `href`. Loading is `aria-busy` and does not set `disabled`. | Yes. `weight="primary"`, `type="submit"`, `loading={busy}`. The form blocks a repeat submit. |
| Submit wait mark | Spinner | [spinner.md](../design-system/component-specs/foundations/spinner.md) | Proposed. Needs Review. Independent of Button. | The stylesheet rotates for `0.8s` when the duration variable is unset. Button does not render it. | Yes, as Button children beside the label while `loading` is true. Login CSS paints `.panel-submit-spinner`. |
| Field error | Validation Message | [validation-message.md](../design-system/component-specs/forms/validation-message.md) section 18 | Proposed. Needs Review. The login span is a form-level source. Success paint stays Open. | The component exists. This page does not import it. | No. The form span has `role="alert"`. Empty fields set `aria-invalid` and `aria-describedby` on that field only. |
| One field | Form Field | [form-field.md](../design-system/component-specs/forms/form-field.md) section 18 | Proposed. Needs Review. Label, control, optional helper, optional message. Required paint stays Open. | The label's `htmlFor` is the control id. | Yes. Label and control only. The form-level span stays outside the field. |
| Form heading | Section Header | [section-header.md](../design-system/component-specs/layout/section-header.md) | Proposed. Needs Review. | A structural component exists. Its job is a section title and actions. | No. `خوش آمدید` is the page `h1`. |
| Mark, brand, date, support line, showcase, robot | None | — | — | — | These stay in the login components. |

The visual source for the five specs is `src/components/PanelPasswordForm/PanelPasswordForm.css`, the markup in `PanelPasswordForm.tsx`, and `box-sizing: border-box` in `src/styles/global.css`. A value that file does not set stays Open in the spec. The hexes are not mapped to semantic tokens.

### Recorded contracts

Catalog status is unchanged. The page now renders Text Input, Password Input, Form Field, and Button. Login CSS owns their look. The contracts below stay the component contracts. They do not add a component.

| Login part | Shared component | Contract |
|---|---|---|
| Username | Text Input | Controlled or uncontrolled string. `type` is `text`, `email`, `tel`, `url`, or `search`. `password` is not a Text Input type. `number` stays Open. Size `md` at 52px. |
| Password | Password Input | The same shared text-field props, without `type`. The login page sets `visibilityToggle`. The secret starts hidden. An enabled toggle uses Icon Button with `eye` and `eye-off`. The catalog glyph question stays Open. The page paints the two names. |
| Each field's label and messages | Form Field | Slots `label`, `control`, `helperText`, and `validationMessage`. It does not validate. The label connects to the control. Helper and validation merge into `aria-describedby`. If both required and optional are requested, required wins. |
| Field error and field status | Validation Message | `state` is `error` or `success`. An immediate error defaults to `role="alert"`. Success and ordinary messages default to `role="status"`. An empty message creates nothing. |
| Submit | Button | `weight` is `primary`, `secondary`, or `tertiary`. `intent` is optional and independent, value `destructive`. `children` is the main content. `type` includes `submit`. Loading sets `aria-busy` and does not set `disabled`. The consumer or the form prevents a repeat action. Native props and `ref` stay Open. |
| Wait mark beside the submit content | Spinner | Separate from Button. The login page puts it in Button children beside the label while loading. Login CSS keeps the button size and paints the mark. The real stylesheet rotation is `0.8s` when the duration variable is unset. |
| Form-level result | None of these | The login span stays outside Form Field. |

Form Field owns each field's label and messages. Text Input and Password Input are the controls in `control`. Password Input adds `visibilityToggle` and does not take `type`. The login page turns that toggle on. Button submits with `weight` and does not render Spinner. The page composes Spinner beside the submit label. The mark, date, support line, showcase, robot, and `LoginUnavailable` stay login-specific. No 91st shared component is added.

A placeholder color token is needed and is not created. That need stays Proposed / Open. `color.border.focus` is not ready: it has no mapping and no value. The login focus paint and `--jw-button-focus-outline` are not that token. Border width focus and shadow focus are not guessed.

### Why the shared rows are not usable yet

The specs do not approve the components. The page imports Text Input, Password Input, Form Field, and Button. Those components still have no shared paint. The login button's busy state passes `loading` and does not set `disabled`. Switch stays off this page.

The page error is one message for the submit result, with `role="alert"`. An empty field also points `aria-invalid` and `aria-describedby` at that message. Validation Message stays the field-status component and is not imported here. No placeholder color token exists. `color.border.focus` is not ready.

### Login-specific pieces

These stay in the login components because they are this screen, not a missing catalog row.

- The mark `ن`, the brand lines, and the support line are this page's identity and copy. Icon Button is an action, and this mark is not an action.
- The date pill is this page's date text. Badge is a text chip with no date behavior, and its design is still Needs Review.
- The showcase, its pill, its heading, and the robot image are this screen's illustration. They are not a shared control.
- `LoginUnavailable` is the route message for an invalid or ambiguous address. It is not Validation Message.

### Shared UI gaps

Status is unchanged.

- Validation Message is not the form-level span. Password Input and Form Field are implemented and used. Their catalog status stays Proposed.
- Text Input cannot be the password field.
- Button has no `href`. The login page uses `loading`, which sets `aria-busy` and does not set `disabled`.
- Switch is not a password reveal. The login page enables Password Input's visibility toggle. Icon names are `eye` and `eye-off`. The catalog glyph question stays Open. Login CSS paints them.
- Spinner stays out of Button's source. This page renders it beside the submit label while `loading` is true and removes it when loading ends.
- Shared styles read `--jw-*` and do not set brand hex. The panel-login palette in [colors.md](../design-system/colors.md) section 11 stays on this login and is not a semantic mapping.
- No shared component reads the hostname or the panel type.

The robot image uses `object-fit: contain` and `height: auto`, so the bitmap keeps its ratio. Login CSS asks for font-weight 700 at most. `.tabular-nums` is scoped under `.panel-login`.

## H. Open decisions

Left open on purpose. This file does not guess them.

1. How real store domains are registered and verified.
2. Whether a store uses a dedicated domain, a subdomain, or both.
3. The exact Store Admin path pattern, including any path under the `/admin` example.
4. The auth endpoint for each context.
5. The session and cookie boundary for each context, including whether contexts share storage.
6. The post-login destination for each context.
7. Official domains and paths of any panel other than the two examples.
8. What the page shows when title, branding, or logo is empty.
9. Whether any development host besides `localhost:5173` should receive a setting. Phase 1's setting is only `localhost`, port `5173`, path `/login`.
10. Pattern syntax, if exact paths are later extended.
11. A production port rule. Phase 1 compares the URL hostname, which does not include the port. The development setting is the only match that requires port `5173`.
12. The sign-in payload.
13. `number` as a Text Input type. It stays pending catalog review.
14. Native button props and `ref` on Button.
15. The reveal icon name and glyph.
16. A placeholder color token. None is created.
17. The mapping and the value of `color.border.focus`. It is not ready. The current button focus outline is not that token.
18. Border width focus and shadow focus. Neither id nor value is guessed.
19. The exact way Login composes Spinner with Button content.

### What `loginDomain` does today

`loginDomain` remains the empty string and is not read by `submitPanelLogin`. A permitted page sends its own hostname as `domain`. The production registry still has no store row, so an unregistered store host does not submit and does not receive another host.

Sign-in can reach the existing POST when the context resolves. A valid stored session opens the panel inside this app. `platformPanelRoute()` is still `null`, and `apps/admin` still does not supply that route. **Needs Review.**

## Suggested implementation order

**Proposed.** This is an order of work. It is not an approval to build, and it is not a change to catalog status.

1. Registry, resolver, dev-host exclusion, and the submit and session gate. Phase 1 does this. Store Admin is still absent from the registry.
2. Settle store-domain registration and the Store Admin path pattern before a real store row is entered.
3. The platform domain now comes from the resolved context. `loginDomain` is not that domain. Store registration is still open, and no store row was added.
4. The current POST and the `localStorage` session write are connected for that one body. Success with a valid session shows the panel in this app. Do not send the person to the marketing landing. **Needs Review.**
5. The username is Text Input, the password is Password Input with `visibilityToggle` on, each label is Form Field, and submit is Button `weight="primary"` with `loading`. Spinner is composed beside that label. The form-level span stays outside Validation Message. Do not use Switch as a password control. Do not add a branding component to unify the current look.

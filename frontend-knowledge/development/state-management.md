# State management

**Document status: Needs Review.** This file was empty. It records what this checkout does. It does not install Zustand.

Observed on 9 Dec 2026:

- Server lists for stores and modules use `@tanstack/react-query` inside the root panel. Stores use a client with `gcTime: 0`. Modules keep the loaded filter with `staleTime` and `gcTime` set to `Infinity` in the page.
- Panel chrome, the sample `DemoDb`, and dialog flags are React state in `PlatformPanel` and the page functions.
- The panel session is `localStorage` key `joorweb.panel.session.v1`.
- Zustand, React Hook Form, and Zod are named in `frontend-rules.md` and are not dependencies of this tree.

Do not add a second store for data the query client or the session key already holds.

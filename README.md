# React render practice

Three original Kode Kombat browser experiments about state identity, Effect dependencies and refs. Each lesson has its own page and fresh React root. Deliberately incorrect variants are labelled; they are comparisons to understand, not production patterns to copy.

## Run locally

Use **Node.js 22** and npm. The verified version is Node 22.19.0. React and React DOM are pinned to **19.3.1**, and esbuild to **0.28.2**. The lockfile preserves those dependencies.

From this directory:

```bash
npm ci
npm run build
npm start
```

Open **http://127.0.0.1:54244/**, then choose a lesson. The server binds to this computer's loopback interface only. If that port is already used, leave the other process alone and choose another:

```bash
PORT=54245 npm start
```

Reload a lesson to restore its initial state. There are no API keys, accounts, database or backend service requirements. Installation downloads the pinned npm dependencies; after building, the example pages run from their local bundles. `private: true` in package.json prevents accidental npm publication; it does not restrict access to this source repository.

## 29 — Array state identity

Open `/29-array-state.html`.

1. In **Deliberate mutation bug**, click Add Bread once. The internal array changes, but the displayed list remains Milk. `push()` changes the existing array; the setter receives that same reference.
2. Click Rerender another label in that same panel. The earlier Bread appears without another addition: a separate state update exposed the mutation that was already present.
3. In **Pure new-array updater**, click Add Bread. It displays Milk, Bread while preserving the previous array. The fixture records actual committed state references separately from UI state; that instrumentation does not force the broken panel to render.
4. In **Two queued additions**, one button click produces Milk, Bread, Bread. Each pure updater receives the preceding pending array and returns a new one. The duplicate string is intentional.

Arrays contain ordinary strings. Copying an outer array does not make nested objects independent.

## 30 — Two links in an Effect update cycle

Open `/30-effect-loop.html`.

The **first case is deliberately incorrect and stops after three Effect-triggered state updates so it can be inspected without hanging the browser**. That guard is test instrumentation, **not the production fix**.

Its cycle has two links: the Effect sets state to a new array, and the resulting render creates a new object dependency. The next Effect can then repeat the update. The comparison panels break those links separately:

- A fresh dependency without an Effect state update runs again only when an explicit event requests another render.
- A state update with an unchanged primitive dependency does not create the same repeating cycle.
- The useful filtered list can be derived directly during rendering. Change its Prefix selector from B to M to display Milk, without a filtering Effect.

**Only this page uses a non-Strict diagnostic mount.** In the controlled development fixture, initial inspection gives four bad-case Effect runs but only three guarded state updates, one observe-only Effect and one stable-dependency Effect. Clicking Render once adds one observe-only Effect; the stable case stays unchanged. These exact counts are scoped to that mount and fixture, not a universal React count guarantee. Finite additional StrictMode development checks differ from a self-sustaining update cycle. Do not disable StrictMode in an application merely to hide a problem.

The derived-render correction is ordinary React code; the diagnostic mount does not make it dependent on special non-Strict behavior. Do not suppress dependencies or memoize everything as a universal repair.

## 31 — Persistent refs and visible state

Open `/31-ref-render.html`.

The first component intentionally demonstrates an **incorrect render-time read of mutable `ref.current`**. Two ref-only clicks log one and two while its display remains zero. This is not recommended application code.

The correct components render from state and access `current` inside events:

- Add visible count requests a React update and changes the displayed number.
- Log hidden click preserves a non-rendering value across those renders.
- Focus input uses the actual DOM handle after attachment. The browser moves focus without needing a state-counter update.
- In the combined comparison, changing state requests the render; a later ref-only click does not request another one.

## Source and verification scope

The lesson bodies in `lessons/` are exact copies of the browser-tested tutorial sources. Thin entry files import them without changing their code. Lessons 29 and 31 retain their own **React StrictMode development mounts**. Lesson 30 retains its explicitly scoped non-Strict diagnostic mount. Bundles are intentionally development builds so the recorded comparison context remains clear.

Actual browser checks cover visible behavior, array reference identity, preserved previous contents, bounded Effect counts, derived filtering, persistent event values and `document.activeElement`. Such checks do not establish a pleasant narration, channel traction, universal performance results or behavior in every browser.

## License

Original practice source is provided under the MIT license in `LICENSE`. React and esbuild retain their own licenses; bundled dependency notices are preserved by the build.

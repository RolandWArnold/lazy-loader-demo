# Micro-Frontend Plugin Shell (React)

**What this is.** A lightweight shell that composes independently built React micro-apps at runtime via a tiny loader and a typed `mount(el, props) → unmount()` contract.

**Why this pattern.** Team autonomy, on-demand loading (faster initial load), and clear failure surface without a heavy runtime framework.

## Architecture
Host (React 18) → dynamic import of child bundle → calls child's `mount(el, props)`. React/ReactDOM are **externals** (UMD); the host provides `window.React/ReactDOM` used by all children.

## Run locally
Host: :4444; Children: :4445 (host proxies `/children/*` → :4445).
```bash
yarn install && (cd children && yarn install)
yarn start        # host + children
# or:
yarn start:parent # :4444
(cd children && yarn start) # :4445
// children/common/lazy/appState.js
import { createContext, useContext, useMemo, useRef, useEffect } from 'react';

const Ctx = createContext([{}, {}]);

let _getStores = null;
export function setStoresAccessor(fn) { _getStores = fn; }
export function getStores() {
  if (!_getStores) throw new Error("Stores accessor not set yet");
  return _getStores();
}

function createStore() {
  const listeners = new Set();
  const subs = new WeakMap();
  let state = {};

  return {
    initialize: (subscribeSpec, defaults = {}) => {
      // Seed the store with defaults for requested keys (once).
      const keys = Object.keys(subscribeSpec || {});
      const patch = {};
      keys.forEach((k) => {
        if (state[k] === undefined && defaults[k] !== undefined) patch[k] = defaults[k];
      });
      if (Object.keys(patch).length) state = { ...state, ...patch };
      // Return initial slice for the component's local useState
      const slice = {};
      keys.forEach((k) => (slice[k] = state[k]));
      return slice;
    },

    subscribe: ([value, setValue], subscribeSpec = {}) => {
      const keys = Object.keys(subscribeSpec || {});
      // de-dupe: only add one handler per setValue
      if (subs.has(setValue)) {
        const slice = {};
        keys.forEach((k) => (slice[k] = state[k]));
        return slice;
      }
      const handler = (patch) => {
        // Only update if at least one subscribed key changed
        const subset = {};
        let changed = false;
        keys.forEach((k) => {
          if (k in patch) {
            subset[k] = patch[k];
            changed = true;
          }
        });
        if (changed) setValue((prev) => ({ ...prev, ...subset }));
      };
      listeners.add(handler);
      subs.set(setValue, handler);

      // Keep the old return value for compatibility (rarely used)
      const slice = {};
      keys.forEach((k) => (slice[k] = state[k]));
      return slice;
    },

    unsubscribe: (setValue) => {
      const h = subs.get(setValue);
      if (h) {
        listeners.delete(h);
        subs.delete(setValue);
      }
    },

    publish: (patch = {}) => {
      if (!patch || typeof patch !== 'object') return;

      const newState = { ...state };
      const notificationPatch = {};

      Object.keys(patch).forEach(key => {
        const oldValue = state[key];
        const newValue = patch[key];

        // Special handling for 'messages' to merge instead of replace
        if (key === 'messages' && typeof oldValue === 'object' && oldValue !== null && typeof newValue === 'object' && newValue !== null) {
          newState[key] = { ...oldValue, ...newValue };
        } else {
          newState[key] = newValue;
        }
        // The notification patch should reflect the entire new state for subscribers
        notificationPatch[key] = newState[key];
      });

      state = newState;
      listeners.forEach((fn) => fn(notificationPatch));
    },

    unpublish: (patch = {}) => {
      // Supports removing nested keys for objects like 'messages'
      const stateToModify = { ...state };
      const notificationPatch = {};

      Object.keys(patch || {}).forEach(key => {
        if (stateToModify[key] && typeof patch[key] === 'object' && patch[key] !== null) {
          // Nested unpublish: e.g., unpublish({ messages: { key1: undefined } })
          const newNestedState = { ...stateToModify[key] };
          Object.keys(patch[key]).forEach(nestedKey => {
            delete newNestedState[nestedKey];
          });
          stateToModify[key] = newNestedState;
          notificationPatch[key] = newNestedState;
        } else {
          // Top-level unpublish: e.g., unpublish({ someKey: undefined })
          delete stateToModify[key];
          notificationPatch[key] = undefined;
        }
      });

      state = stateToModify;
      listeners.forEach((fn) => fn(notificationPatch));
    },
  };
}

export function withAppState(Component) {
  return function Wrapped(props) {
    const requestHandler = {};

    // --- view scoping ---
    // A "view" represents a unique instance of a child component on the page.
    // Default it to the parent path if a specific viewKey is not provided.
    const viewKey =
      props.viewKey ||
      props.history?.location?.pathname ||
      (typeof window !== 'undefined' ? window.location.pathname : 'default');

    // --- dirty flag that survives across sessions ---
    const dirtyKey = `__mf_dirty__:${props.appName || 'unknown'}:${viewKey}`;
    console.log("Dirty Key:", dirtyKey);
    const selfRef = useRef(false);

    // Initialize from localStorage once when the component mounts or viewKey changes.
    useEffect(() => {
      console.log("DirasdtyDirasdtyDirasdtyDirasdtyDirasdtyDirasdty Key:", dirtyKey);
      try {
        selfRef.current = localStorage.getItem(dirtyKey) === '1';
      } catch (e) {
        console.error("Could not access localStorage for dirty flag:", e);
      }
    }, [dirtyKey]);

    const self = useMemo(() => ({
      appName: props.appName,
      setDirty: () => {
        selfRef.current = true;
        try { localStorage.setItem(dirtyKey, '1'); } catch (e) { /* ignore */ }
      },
      unsetDirty: () => {
        selfRef.current = false;
        try { localStorage.removeItem(dirtyKey); } catch (e) { /* ignore */ }
      },
      isDirty: () => selfRef.current,
    }), [props.appName, dirtyKey]);

    // LOCAL: Persists in this browser tab for THIS child + view combination.
    // Survives component re-mounts as long as you return to the same view.
    const localStore = useMemo(() => {
      const key = '__mf_viewStores__';
      const app = props.appName || 'unknown';
      const id = `${app}|${viewKey}`;
      const all = (window[key] = window[key] || {});
      all[id] = all[id] || createStore();
      return all[id];
    }, [props.appName, viewKey]);

    // SESSION: Ephemeral per view; recreated when you switch away from a view and back.
    const sessionStore = useMemo(() => createStore(), [viewKey]);

    // GLOBAL: Singleton store shared across all components in the entire application.
    const globalStore = useMemo(() => {
      const key = '__mf_globalStore__';
      if (!window[key]) window[key] = createStore();
      return window[key];
    }, []);

    const state = useMemo(
      () => ({ requestHandler, self, viewKey, globalStore, localStore, sessionStore, ...props }),
      [requestHandler, self, viewKey, globalStore, localStore, sessionStore, props]
    );

    useEffect(() => {
      setStoresAccessor(() => state);
    }, [state]);

    const ctx = useMemo(() => [state, {}], [state]);

    return (
      <Ctx.Provider value={ctx}>
        <Component {...props} />
      </Ctx.Provider>
    );
  };
}

export const useStateValue = () => useContext(Ctx);
// Minimal registration helper used by all children.
// Must match the parent loader's registry key + event name.
const REGISTRY_KEY = '__ReactLazyRegistry__';
const REGISTERED_EVENT = 'ReactLazyLoader:registered';

/**
 * registerChild('childOne', { app: withAppState(app), generatePropDependentState })
 */
export default function registerChild(appName, entry) {
  if (!appName) throw new Error('registerChild requires appName');
  if (!entry || !entry.app) throw new Error(`registerChild("${appName}") requires { app }`);

  const w = typeof window !== 'undefined' ? window : {};
  if (!w[REGISTRY_KEY]) w[REGISTRY_KEY] = {};
  w[REGISTRY_KEY][appName] = entry;

  // Notify the parent loader that this child is ready
  try {
    w.dispatchEvent(new CustomEvent(REGISTERED_EVENT, { detail: { appName } }));
  } catch {
    // IE11-style fallback
    if (w.document && w.document.createEvent) {
      const evt = w.document.createEvent('Event');
      evt.initEvent(REGISTERED_EVENT, true, true);
      evt.detail = { appName };
      w.dispatchEvent(evt);
    }
  }
}

import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

/** Shared global registry key + event name used by both parent and children */
const REGISTRY_KEY = '__ReactLazyRegistry__';
const REGISTERED_EVENT = 'ReactLazyLoader:registered';

/** Ensure the global registry exists */
function getRegistry() {
  if (typeof window === 'undefined') return {};
  if (!window[REGISTRY_KEY]) window[REGISTRY_KEY] = {};
  return window[REGISTRY_KEY];
}

/** Dedup JS loads per URL */
const scriptPromises = new Map();
function loadScriptOnce(url, { timeout = 30000 } = {}) {
  if (!url) return Promise.reject(new Error('No endpoint URL provided'));
  if (scriptPromises.has(url)) return scriptPromises.get(url);

  const p = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    let to = null;

    const done = (err) => {
      if (to) clearTimeout(to);
      s.onload = s.onerror = null;
      err ? reject(err) : resolve();
    };

    s.onload = () => done();
    s.onerror = () => done(new Error(`Failed to load script: ${url}`));
    document.head.appendChild(s);

    if (timeout > 0) {
      to = setTimeout(
        () => done(new Error(`Script load timeout after ${timeout}ms: ${url}`)),
        timeout
      );
    }
  });

  scriptPromises.set(url, p);
  return p;
}

/** Wait until the child registers with a matching appName */
function waitForRegistration(appName, { timeout = 15000 } = {}) {
  const reg = getRegistry();
  if (reg[appName]) return Promise.resolve(reg[appName]);

  return new Promise((resolve, reject) => {
    let to = null;
    const onRegistered = (e) => {
      try {
        const { appName: name } = (e && e.detail) || {};
        if (name === appName) {
          window.removeEventListener(REGISTERED_EVENT, onRegistered);
          if (to) clearTimeout(to);
          const entry = getRegistry()[appName];
          return resolve(entry);
        }
      } catch (_) { /* noop */ }
    };
    window.addEventListener(REGISTERED_EVENT, onRegistered);
    to = setTimeout(() => {
      window.removeEventListener(REGISTERED_EVENT, onRegistered);
      reject(new Error(`Child "${appName}" did not register within ${timeout}ms`));
    }, timeout);
  });
}

/**
 * Props:
 *  - appName: string (must match child Loadable('appName'))
 *  - endpoint: string (URL to the child bundle, e.g. "/children/childOne.bundle.js")
 *  - history: React Router history instance to hand down to the child
 *  - makeRequest: function(method,url,request,timeout?) -> Promise<string> (your wrapper)
 *  - pathPrefix: string; prefix preprended to relative URLs in child requests
 *  - mountProps: object; additional props (e.g., { trackingIdPrefix, ... })
 *
 * Behavior:
 *   1) Loads the JS bundle once.
 *   2) Waits for the child to self-register via Loadable.registerSelf(...)
 *   3) Merges base props -> generated props -> mountProps
 *   4) Renders the child's App component into an isolated div.
 */
export default function ReactLazyLoader({
  appName,
  endpoint,
  history,
  makeRequest,
  pathPrefix = '',
  mountProps,
  /** optional: timeoutMs for script+registration */
  timeoutMs = 20000,
  /** optional: show nothing while loading; you can enhance if desired */
  placeholder = null,
  /** optional: render error */
  renderError = (err) => <div style={{ color: 'crimson' }}>{String(err)}</div>,
  className,
  style,
}) {
  const containerRef = useRef(null);
  const handleRef = useRef({ mounted: false, root: null });
  const [status, setStatus] = useState('idle');
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const doMount = async () => {
      setStatus('loading');
      setErr(null);

      try {
        // 1) Load the child bundle (proxied via /children/* in dev)
        await loadScriptOnce(endpoint, { timeout: timeoutMs });

        // 2) Wait for child registration
        const entry = await waitForRegistration(appName, { timeout: timeoutMs });
        if (!entry || !entry.app) {
          throw new Error(`Child "${appName}" registered without an 'app' component`);
        }

        // 3) Build props:
        //    base props → generatePropDependentState(base+mountProps) → mountProps (last wins)
        const baseProps = {
          appName,
          history,
          makeRequest,
          pathPrefix,
        };
        const firstPass = { ...baseProps, ...(mountProps || {}) };

        const generated =
          typeof entry.generatePropDependentState === 'function'
            ? entry.generatePropDependentState(firstPass) || {}
            : {};

        const finalProps = { ...baseProps, ...generated, ...(mountProps || {}) };

        // 4) Mount the child App into our container
        if (!cancelled && containerRef.current) {
          handleRef.current.root = createRoot(containerRef.current);
          handleRef.current.root.render(React.createElement(entry.app, finalProps));
          handleRef.current.mounted = true;
          setStatus('ready');
        }
      } catch (e) {
        if (!cancelled) {
          setErr(e);
          setStatus('error');
        }
      }
    };

    doMount();

    // Clean unmount
    return () => {
      cancelled = true;
      try {
        handleRef.current.root?.unmount();
      } catch (_) {}
      handleRef.current.mounted = false;
    };
    // Important: remount when any of these change
  }, [
    appName,
    endpoint,
    history,
    makeRequest,
    pathPrefix,
    JSON.stringify(mountProps || {}),
    timeoutMs,
  ]);

  return (
    <div className={className} style={style} data-child={appName}>
      {status === 'loading' ? placeholder : null}
      {status === 'error' ? renderError(err) : null}
      <div ref={containerRef} />
    </div>
  );
}

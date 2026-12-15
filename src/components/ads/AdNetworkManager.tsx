import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HILLTOPADS_CONFIG, isAdEligibleRoute, MONETAG_CONFIG } from './adConfig';

const LOADED_NETWORKS = new Set<string>();
const NETWORK_ATTR = 'data-rajclimatebox-network';

function appendMonetagScript(id: string, zone: string, src: string): void {
  if (LOADED_NETWORKS.has(id)) return;
  if (document.querySelector(`script[data-zone="${zone}"]`)) {
    LOADED_NETWORKS.add(id);
    return;
  }

  try {
    const target = [document.documentElement, document.body].filter(Boolean).pop();
    if (!target) return;

    const s = document.createElement('script');
    s.dataset.zone = zone;
    s.src = src;
    s.async = true;
    s.setAttribute(NETWORK_ATTR, id);
    s.onerror = () => {
      // Fail silently if blocked by ad blocker or offline
    };

    target.appendChild(s);
    LOADED_NETWORKS.add(id);
  } catch {
    // Never interrupt site functionality
  }
}

function appendHilltopAdsScript(): void {
  const { id, src, referrerPolicy } = HILLTOPADS_CONFIG;
  if (LOADED_NETWORKS.has(id)) return;
  if (document.querySelector(`script[${NETWORK_ATTR}="${id}"]`)) {
    LOADED_NETWORKS.add(id);
    return;
  }

  try {
    const d = document;
    const s = d.createElement('script') as HTMLScriptElement & {
      settings?: Record<string, unknown>;
    };
    const l = d.currentScript || d.scripts[d.scripts.length - 1];
    s.settings = {};
    s.src = src;
    s.async = true;
    s.referrerPolicy = referrerPolicy;
    s.setAttribute(NETWORK_ATTR, id);
    s.onerror = () => {
      // Fail silently if blocked by ad blocker or offline
    };

    if (l && l.parentNode) {
      l.parentNode.insertBefore(s, l);
    } else if (d.body) {
      d.body.appendChild(s);
    }
    LOADED_NETWORKS.add(id);
  } catch {
    // Never interrupt site functionality
  }
}

function canLoadVignetteWithFrequencyCap(): boolean {
  try {
    const raw = window.localStorage.getItem(MONETAG_CONFIG.vignette.storageKey);
    if (!raw) return true;
    const lastLoaded = Number(raw);
    if (!Number.isFinite(lastLoaded)) return true;
    return Date.now() - lastLoaded >= MONETAG_CONFIG.vignette.cooldownMs;
  } catch {
    // If storage is unavailable (private browsing), allow once per session via LOADED_NETWORKS
    return true;
  }
}

function markVignetteLoaded(): void {
  try {
    window.localStorage.setItem(MONETAG_CONFIG.vignette.storageKey, String(Date.now()));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

/**
 * Route-aware singleton manager for Monetag (In-Page Push + frequency-capped Vignette)
 * and HilltopAds. Only activates on eligible public content/tool pages and prevents
 * duplicate script injection across SPA route transitions.
 */
export function AdNetworkManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isAdEligibleRoute(pathname)) return;

    const timers: number[] = [];

    // 1. Monetag In-Page Push (Zone 12499939) — non-blocking load after initial paint
    timers.push(
      window.setTimeout(() => {
        appendMonetagScript(
          MONETAG_CONFIG.inPagePush.id,
          MONETAG_CONFIG.inPagePush.zone,
          MONETAG_CONFIG.inPagePush.src
        );
      }, 1200)
    );

    // 2. HilltopAds — non-intrusive deferred load after primary content renders
    timers.push(
      window.setTimeout(() => {
        appendHilltopAdsScript();
      }, 2200)
    );

    // 3. Monetag Vignette (Zone 12499942) — limited frequency (15-min cap) & delayed load
    if (canLoadVignetteWithFrequencyCap()) {
      timers.push(
        window.setTimeout(() => {
          if (canLoadVignetteWithFrequencyCap()) {
            appendMonetagScript(
              MONETAG_CONFIG.vignette.id,
              MONETAG_CONFIG.vignette.zone,
              MONETAG_CONFIG.vignette.src
            );
            markVignetteLoaded();
          }
        }, 4000)
      );
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);

  return null;
}

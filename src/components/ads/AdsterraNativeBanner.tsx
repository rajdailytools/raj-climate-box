import React, { useEffect, useRef } from 'react';
import { ADSTERRA_NATIVE_CONFIG } from './adConfig';
import { AdErrorBoundary } from './AdErrorBoundary';

interface AdsterraNativeBannerProps {
  slotName?: string;
  className?: string;
}

const SCRIPT_ATTR = 'data-rajclimatebox-ad';

function AdsterraNativeBannerInner({
  slotName = 'native-article',
  className = '',
}: AdsterraNativeBannerProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    try {
      // Remove any stale instance before injecting so there are never duplicate scripts
      const existing = document.querySelector<HTMLScriptElement>(
        `script[${SCRIPT_ATTR}="${ADSTERRA_NATIVE_CONFIG.id}"]`
      );
      if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute(SCRIPT_ATTR, ADSTERRA_NATIVE_CONFIG.id);
      script.src = ADSTERRA_NATIVE_CONFIG.scriptSrc;
      script.onerror = () => {
        // Gracefully ignore blocked or failed third-party ad requests
      };

      wrapper.insertBefore(script, wrapper.firstChild);

      return () => {
        try {
          if (script.parentNode) {
            script.parentNode.removeChild(script);
          }
        } catch {
          // Ignore cleanup errors
        }
      };
    } catch {
      // Never break page rendering if script injection fails
      return undefined;
    }
  }, []);

  return (
    <aside
      aria-label={`Sponsored content - ${slotName}`}
      data-ad-network="adsterra"
      data-ad-unit={ADSTERRA_NATIVE_CONFIG.id}
      data-ad-slot={slotName}
      className={`w-full ${className}`}
    >
      <div
        ref={wrapperRef}
        className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] space-y-2.5"
      >
        <p className="text-[10px] font-medium uppercase tracking-wider text-[#71838A] dark:text-[#8DA9B3] select-none">
          Sponsored
        </p>
        <div
          id={ADSTERRA_NATIVE_CONFIG.containerId}
          className="min-h-[120px] w-full overflow-hidden"
        />
      </div>
    </aside>
  );
}

export function AdsterraNativeBanner(props: AdsterraNativeBannerProps) {
  return (
    <AdErrorBoundary>
      <AdsterraNativeBannerInner {...props} />
    </AdErrorBoundary>
  );
}

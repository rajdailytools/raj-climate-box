import React, { useMemo } from 'react';
import { ADSTERRA_BANNERS, AdsterraBannerVariant } from './adConfig';
import { AdErrorBoundary, useMediaQuery } from './AdErrorBoundary';

interface AdsterraBannerProps {
  variant: AdsterraBannerVariant;
  /** Optional placement identifier for debugging/accessibility */
  slotName: string;
  /** Render only on desktop viewports (>= 1280px) */
  desktopOnly?: boolean;
  /** Render only on mobile viewports (< 768px) */
  mobileOnly?: boolean;
  className?: string;
}

/**
 * Builds an isolated HTML document containing the exact official Adsterra
 * atOptions + invoke script pair so multiple banners on the same page
 * never overwrite each other's global atOptions variable.
 */
function buildAdsterraSrcDoc(variant: AdsterraBannerVariant): string {
  const spec = ADSTERRA_BANNERS[variant];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${spec.width}px;
    height: ${spec.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${spec.key}',
    'format' : '${spec.format}',
    'height' : ${spec.height},
    'width' : ${spec.width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${spec.src}"></script>
</body>
</html>`;
}

const VARIANT_SIZE_CLASSES: Record<AdsterraBannerVariant, string> = {
  '160x300': 'w-[160px] h-[300px] min-w-[160px] min-h-[300px]',
  '160x600': 'w-[160px] h-[600px] min-w-[160px] min-h-[600px]',
  '300x250': 'w-[300px] h-[250px] min-w-[300px] min-h-[250px]',
  '320x50': 'w-[320px] h-[50px] max-w-full min-h-[50px]',
};

function AdsterraBannerInner({
  variant,
  slotName,
  desktopOnly = false,
  mobileOnly = false,
  className = '',
}: AdsterraBannerProps) {
  const isDesktop = useMediaQuery('(min-width: 1280px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  const spec = ADSTERRA_BANNERS[variant];
  const srcDoc = useMemo(() => buildAdsterraSrcDoc(variant), [variant]);
  const sizeClass = VARIANT_SIZE_CLASSES[variant];

  if (desktopOnly && !isDesktop) return null;
  if (mobileOnly && !isMobile) return null;

  return (
    <aside
      aria-label={`Advertisement - ${slotName}`}
      data-ad-network="adsterra"
      data-ad-unit={spec.id}
      data-ad-slot={slotName}
      className={`flex flex-col items-center justify-center ${className}`}
    >
      <div className="rounded-xl border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white/80 dark:bg-[#102B37]/80 p-2 flex flex-col items-center gap-1.5 max-w-full overflow-hidden">
        <span className="text-[10px] font-medium uppercase tracking-wider text-[#71838A] dark:text-[#8DA9B3] select-none leading-none">
          Advertisement
        </span>
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-lg bg-[#F4FAFA] dark:bg-[#091D27] ${sizeClass}`}
        >
          <iframe
            title={`Advertisement ${variant} (${slotName})`}
            srcDoc={srcDoc}
            width={spec.width}
            height={spec.height}
            scrolling="no"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0 block overflow-hidden max-w-full"
          />
        </div>
      </div>
    </aside>
  );
}

export function AdsterraBanner(props: AdsterraBannerProps) {
  return (
    <AdErrorBoundary>
      <AdsterraBannerInner {...props} />
    </AdErrorBoundary>
  );
}

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyResultButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyResultButton({
  text,
  label = 'Copy Result',
  className = '',
}: CopyResultButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0B1712] text-[#163326] dark:text-[#E8F4ED] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#4F6B5D] dark:text-[#9DB8A9]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

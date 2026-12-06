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
      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#091D27] text-[#172C35] dark:text-[#EAF5F6] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#556B73] dark:text-[#9BB5BF]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

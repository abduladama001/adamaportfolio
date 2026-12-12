import {useState} from 'react';
import {Check, Copy} from 'lucide-react';

interface CodeBlockProps {
  label: string;
  language: string;
  code: string;
}

export default function CodeBlock({label, language, code}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="my-5 overflow-hidden border border-[#34393c] border-l-4 border-l-[#c8e36a] bg-[#0b0d0e] text-[#f6f5f1]">
      <div className="flex items-center justify-between gap-4 border-b border-[#34393c] bg-[#191c1f] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs uppercase tracking-wider text-[#eae7df] truncate">
            {label}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#c8e36a] shrink-0">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label} code`}
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 border border-[#34393c] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#eae7df] hover:border-[#d6a840] hover:text-[#d6a840] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#c8e36a]" aria-hidden="true" />
              <span className="text-[#c8e36a]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#f6f5f1]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

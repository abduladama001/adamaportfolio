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
    <div className="my-5 overflow-hidden rounded-2xl border border-[#30363D] dark:border-dark-border bg-[#0D1117] text-[#E6EDF3] shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-[#30363D] bg-[#161B22] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-[#E6EDF3] truncate">{label}</span>
          <span className="font-mono text-[11px] text-teal-dark shrink-0">{language}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label} code`}
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-full border border-[#30363D] px-3 py-1 font-mono text-xs text-[#E6EDF3] hover:border-teal-dark hover:text-teal-dark transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#3DDC97]" aria-hidden="true" />
              <span className="text-[#3DDC97]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#E6EDF3]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

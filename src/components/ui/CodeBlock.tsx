import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { tokenizeCodeLine } from '../../utils/catalog';
import { cn } from '../../utils/cn';

interface CodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  className?: string;
}

export function CodeBlock({
  code,
  filename = 'component.tsx',
  language = 'tsx',
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = code.split('\n');

  const tokenColorClass = (type: string) => {
    switch (type) {
      case 'keyword':
        return 'text-violet-400';
      case 'string':
        return 'text-emerald-400';
      case 'type':
        return 'text-sky-400';
      case 'comment':
        return 'text-zinc-500 italic';
      case 'punctuation':
        return 'text-zinc-400';
      default:
        return 'text-zinc-100';
    }
  };

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#0D0D12] text-zinc-100',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-800/90 bg-zinc-900/60 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-zinc-300">{filename}</span>
          <span className="text-xs text-zinc-500">{language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${filename} code`}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-800/80 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-700/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4 text-xs leading-6 font-mono">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, lineIdx) => {
              const tokens = tokenizeCodeLine(line);
              return (
                <tr key={lineIdx}>
                  <td
                    aria-hidden="true"
                    className="w-8 select-none pr-4 text-right text-zinc-600 tabular-nums align-top"
                  >
                    {lineIdx + 1}
                  </td>
                  <td className="whitespace-pre align-top">
                    {tokens.length === 0 ? ' ' : null}
                    {tokens.map((tok, tokIdx) => (
                      <span key={tokIdx} className={tokenColorClass(tok.type)}>
                        {tok.value}
                      </span>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

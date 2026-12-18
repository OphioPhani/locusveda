import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, Maximize2 } from 'lucide-react';
import { CodeLanguage } from '../../types/algorithm';
import { getCodeSnippets } from '../../data/codeSnippets';
import { useLocusStore } from '../../store/useLocusStore';
import { CodecModal } from '../ui/CodecPrimitives';

const LANG_TABS: { id: CodeLanguage; label: string; prism: string }[] = [
  { id: 'pseudocode', label: 'Pseudocode', prism: 'javascript' },
  { id: 'c', label: 'C', prism: 'c' },
  { id: 'cpp', label: 'C++', prism: 'cpp' },
  { id: 'java', label: 'Java', prism: 'java' },
  { id: 'python', label: 'Python', prism: 'python' },
  { id: 'rust', label: 'Rust', prism: 'rust' },
  { id: 'ts', label: 'JS / TS', prism: 'typescript' },
  { id: 'go', label: 'Go', prism: 'go' },
];

export function CodeViewer({ activeTag }: { activeTag: string }) {
  const algoId = useLocusStore((s) => s.algoId);
  const codeLanguage = useLocusStore((s) => s.codeLanguage);
  const theme = useLocusStore((s) => s.theme);
  const setCodeLanguage = useLocusStore((s) => s.setCodeLanguage);

  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const snippets = getCodeSnippets(algoId);
  const impl = snippets[codeLanguage] ?? snippets.pseudocode;
  const activeLines = impl.tagLines[activeTag] ?? [];
  const prismLang = LANG_TABS.find((t) => t.id === codeLanguage)?.prism ?? 'javascript';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(impl.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const renderHighlighted = (maxH: string) => (
    <Highlight
      theme={theme === 'dark' ? themes.vsDark : themes.github}
      code={impl.code.trim()}
      language={prismLang}
    >
      {({ style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={`overflow-auto border border-codec-dimline p-2.5 text-[11px] leading-relaxed ${maxH}`}
          style={{
            ...style,
            backgroundColor: theme === 'dark' ? '#010804' : '#f8faf9',
            borderColor: theme === 'dark' ? undefined : '#d1dbd6',
          }}
        >
          {tokens.map((line, i) => {
            const lineNum = i + 1;
            const isHighlighted = activeLines.includes(lineNum);
            const props = getLineProps({ line });
            return (
              <div
                key={i}
                {...props}
                className={`flex gap-2 px-1 transition-colors ${
                  isHighlighted
                    ? 'border-l-2 border-codec-amber bg-codec-amber/15'
                    : 'border-l-2 border-transparent'
                }`}
              >
                <span className="w-5 shrink-0 select-none text-right text-[10px] opacity-40 tabular-nums">
                  {lineNum}
                </span>
                <span className="min-w-0 flex-1 whitespace-pre">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            );
          })}
        </pre>
      )}
    </Highlight>
  );

  return (
    <div className="flex flex-col gap-2">
      {/* Language Tabs + Copy / Expand */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1">
          {LANG_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCodeLanguage(t.id)}
              className={`border px-1.5 py-0.5 text-[10px] tracking-[0.08em] transition-colors ${
                codeLanguage === t.id
                  ? 'border-codec-green bg-codec-green text-codec-black font-bold'
                  : 'border-codec-dimline bg-codec-void/50 text-codec-green/80 hover:border-codec-green'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleCopy}
            className="codec-btn flex items-center gap-1 px-1.5 py-0.5 text-[10px]"
            title="Copy code"
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="codec-btn p-1"
            title="Expand Code Drawer"
            aria-label="Expand Code Drawer"
          >
            <Maximize2 size={11} />
          </button>
        </div>
      </div>

      {renderHighlighted('max-h-[260px]')}

      <CodecModal open={expanded} title={`CODE DRAWER · ${codeLanguage.toUpperCase()}`} onClose={() => setExpanded(false)}>
        {renderHighlighted('max-h-[65vh]')}
      </CodecModal>
    </div>
  );
}

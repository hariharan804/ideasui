import type { ReactNode } from 'react';

type CodeLang = 'tsx' | 'css' | 'bash';

interface TokenSpec {
  readonly pattern: RegExp;
  readonly className: string;
}

const TOKEN_RULES: Record<CodeLang, readonly TokenSpec[]> = {
  tsx: [
    { pattern: /\/\/[^\n]*/y, className: 'text-content-tertiary italic' },
    { pattern: /'[^\n']*'|"[^\n"]*"/y, className: 'text-on-success-subtle' },
    {
      pattern: /\b(?:import|from|export|function|return|const|let|type)\b/y,
      className: 'text-primary font-medium',
    },
    { pattern: /<\/?[A-Za-z][\dA-Za-z]*|\/?>/y, className: 'text-secondary font-medium' },
    { pattern: /\b[a-z][\dA-Za-z-]*(?==)/y, className: 'text-on-warning-subtle' },
    { pattern: /\b[A-Za-z][\dA-Za-z]*(?=\()/y, className: 'text-on-secondary-subtle' },
  ],
  css: [
    { pattern: /\/\*[\S\s]*?\*\//y, className: 'text-content-tertiary italic' },
    { pattern: /'[^\n']*'|"[^\n"]*"/y, className: 'text-on-success-subtle' },
    { pattern: /@[a-z-]+/y, className: 'text-primary font-medium' },
  ],
  bash: [
    { pattern: /\b(?:pnpm|npm|yarn|bun|add|install)\b/y, className: 'text-primary font-medium' },
    { pattern: /@[\d/a-z-]+/y, className: 'text-on-success-subtle' },
  ],
};

function matchRule(code: string, index: number, rules: readonly TokenSpec[]) {
  for (const rule of rules) {
    rule.pattern.lastIndex = index;
    const match = rule.pattern.exec(code);

    if (match) {
      return { text: match[0], className: rule.className };
    }
  }

  return null;
}

function tokenizeCode(code: string, lang: CodeLang): ReactNode[] {
  const rules = TOKEN_RULES[lang];
  const nodes: ReactNode[] = [];
  let plainBuffer = '';
  let index = 0;

  while (index < code.length) {
    const matched = matchRule(code, index, rules);

    if (matched) {
      if (plainBuffer) {
        nodes.push(plainBuffer);
        plainBuffer = '';
      }
      nodes.push(
        <span key={`${index}-${matched.text}`} className={matched.className}>
          {matched.text}
        </span>,
      );
      index += matched.text.length;
    } else {
      plainBuffer += code[index] ?? '';
      index += 1;
    }
  }

  if (plainBuffer) {
    nodes.push(plainBuffer);
  }

  return nodes;
}

/** Lightweight, zero-dependency syntax highlighter using semantic IdeasUI OKLCH tokens. */
export function HighlightedCode({ code, lang }: Readonly<{ code: string; lang: CodeLang }>) {
  return <code>{tokenizeCode(code, lang)}</code>;
}

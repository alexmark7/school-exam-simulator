import { Fragment } from 'react';
import { CodeText } from './CodeBlock';
import { highlightCode, inlineCode } from './code-syntax';

/** Render the notes' inline code style without interpreting prose as HTML. */
export function FormattedText({ text, language }: { text: string; language?: string }) {
  const parts = text.split(inlineCode);
  if (parts.length === 1) return text;
  return parts.map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    const code = part.slice(1, -1);
    return (
      <code className="inline-code" key={index} translate="no">
        <CodeText code={code} tokens={highlightCode(code, language)} />
      </code>
    );
  });
}

/** Some older banks store a complete code option without backticks. */
export function OptionText({ text, language }: { text: string; language?: string }) {
  const isSnippet = /^(?:<\/?[a-z][\w-]*(?:\s|\/?>)|<!doctype\b)/i.test(text)
    || /(?:^|\n)\s*(?:const|let|var|int|double|boolean|String)\s+\S+.*[=;]/.test(text)
    || /^[\w$.]+\([^()\r\n]*\)\s*;?$/.test(text);
  if (!isSnippet) return <FormattedText text={text} language={language} />;
  const tokens = highlightCode(text, text.startsWith('<') ? 'html' : language);
  return <code className="matching-code" translate="no"><CodeText code={text} tokens={tokens} /></code>;
}

import { Fragment } from 'react';
import { CodeText } from './CodeBlock';
import { formattedTextParts, highlightCode, isCompleteSnippet } from './code-syntax';

/** Render the notes' inline code style without interpreting prose as HTML. */
export function FormattedText({ text, language }: { text: string; language?: string }) {
  const parts = formattedTextParts(text, language);
  if (parts.length === 1) return text;
  return parts.map((part, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{part}</Fragment>;
    const code = part.startsWith('`') ? part.slice(1, -1) : part;
    return (
      <code className="inline-code" key={index} translate="no">
        <CodeText code={code} tokens={highlightCode(code, code.startsWith('<') ? 'html' : language)} />
      </code>
    );
  });
}

/** Some older banks store a complete code option without backticks. */
export function OptionText({ text, language }: { text: string; language?: string }) {
  if (!isCompleteSnippet(text)) return <FormattedText text={text} language={language} />;
  const tokens = highlightCode(text, text.trimStart().startsWith('<') ? 'html' : language);
  return <code className="matching-code" translate="no"><CodeText code={text} tokens={tokens} /></code>;
}

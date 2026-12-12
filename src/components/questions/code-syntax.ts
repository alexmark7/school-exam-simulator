import { refractor } from 'refractor/core';
import css from 'refractor/css';
import java from 'refractor/java';
import javascript from 'refractor/javascript';
import json from 'refractor/json';
import markup from 'refractor/markup';

type SyntaxNode = ReturnType<typeof refractor.highlight>['children'][number];

// Backticks remain the source of truth when prose includes ambiguous code.
const inlineCodePattern = '`[^`\\r\\n]+`';
const pseudoClass = [
  String.raw`:(?:has|is|not|nth-child|nth-of-type|where)\((?:[^()\r\n]|\([^()\r\n]*\))*\)`,
  '::?(?:after|before|highlight|hint|marked|marker|placeholder|selection)',
  ':(?:active|checked|disabled|first-child|focus-visible|focus|hover|in-range|invalid|link|out-of-range|placeholder-shown|required|root|user-invalid|user-valid|valid|visited)',
].join('|');
const pseudoSelector =
  String.raw`(?<![\w.:/#-])(?:[.#]?[a-z][\w-]*(?:[.#][\w-]+|\[[^\]\r\n]+\])*)?` +
  `(?:${pseudoClass})+` +
  String.raw`(?![\w/]|-(?!\s|$|felter\b|pseudoelementer\b|reglen\b|styling\b|tricket\b))`;
const htmlAttribute = String.raw`[\w:.-]+\s*=\s*(?:"[^"\r\n]*"|'[^'\r\n]*'|[^\s"'<>]+)`;
const booleanAttribute = 'async|autofocus|checked|controls|defer|disabled|hidden|inert|loop|multiple|open|readonly|required|selected';
const htmlTag = String.raw`</?[a-z][a-z0-9-]*(?:\s+(?:${htmlAttribute}|${booleanAttribute}))*\s*/?>`;
const markupPattern = String.raw`${htmlTag}|&(?:lt|gt|amp|quot|apos|nbsp|#\d+|#x[\da-fA-F]+);`;
const javaPackage = String.raw`\bpackage\s+[a-zA-Z_$][\w$]*(?:\.[a-zA-Z_$][\w$]*)+;`;
const inlineMarkup = new RegExp(`(${inlineCodePattern}|${markupPattern})`, 'g');
const inlineWebSyntax = new RegExp(`(${inlineCodePattern}|${markupPattern}|${pseudoSelector})`, 'g');
const inlineJava = new RegExp(`(${inlineCodePattern}|${javaPackage})`, 'g');
const inlineUnlabeled = new RegExp(`(${inlineCodePattern}|${markupPattern}|${pseudoSelector}|${javaPackage})`, 'g');

export function formattedTextParts(text: string, language?: string): string[] {
  const pattern = language === 'java' ? inlineJava
    : language === 'css' || language === 'html' ? inlineWebSyntax
    : language ? inlineMarkup : inlineUnlabeled;
  return text.split(pattern);
}

const callOrIndex = String.raw`(?:\((?:[^()\r\n]|\([^()\r\n]*\))*\)|\[[^\]\r\n]+\])`;
const callExpression = new RegExp(
  String.raw`^(?:(?:new|await)\s+)?[\w$]+(?:\.[\w$]+)*${callOrIndex}(?:\.[\w$]+|${callOrIndex})*;?$`,
);
const htmlSnippet = new RegExp(`^(?:${htmlTag}|<!doctype[^>]*>)(?:[\\s\\S]*>)?$`, 'i');
const cssProperties = [
  String.raw`--[\w-]+|align-[\w-]+|animation(?:-[\w-]+)?|background(?:-[\w-]+)?|border(?:-[\w-]+)?`,
  String.raw`box-sizing|color|display|flex(?:-[\w-]+)?|font(?:-[\w-]+)?|gap|grid(?:-[\w-]+)?|justify-[\w-]+`,
  String.raw`margin(?:-[\w-]+)?|(?:max-|min-)?(?:block-size|inline-size|height|width)|opacity|outline(?:-[\w-]+)?`,
  String.raw`overflow(?:-[\w-]+)?|padding(?:-[\w-]+)?|position|text-wrap|transform|transition(?:-[\w-]+)?|z-index`,
].join('|');
const cssNumericValue = String.raw`[+-]?(?:\d*\.\d+|\d+)[a-z%]*`;
const cssDeclarationValue = [
  String.raw`[-a-z][\w-]*|#[\da-f]+`,
  String.raw`${cssNumericValue}(?:[ \t]+${cssNumericValue})*`,
  String.raw`\d+[ \t]*/[ \t]*\d+`,
  String.raw`[a-z][\w-]*${callOrIndex}`,
].join('|');
// An unterminated declaration needs a recognizable value because labels may continue as prose.
const cssDeclaration = new RegExp(String.raw`^(?:${cssProperties}):[ \t]*(?:${cssDeclarationValue}|[^;{}\r\n]+;)$`);
const cssDisplayKeywords = /^display:[ \t]*(?:block|inline|run-in|flex|grid)[ \t]+(?:block|inline|flow|flow-root|flex|grid|table|ruby)$/;

export function isCompleteSnippet(text: string): boolean {
  const snippet = text.trim();
  return htmlSnippet.test(snippet)
    || /(?:^|\n)\s*(?:const|let|var|int|double|boolean|String)\s+\S+.*[=;]/.test(snippet)
    || callExpression.test(snippet)
    || /^\.[\w$]+\([\s\S]*=>[\s\S]*\);?$/.test(snippet)
    || /^(?:(?:public|private|protected|static|abstract)\s+)+[\w<>[\]]+\s+\w+\([^()\r\n]*\);?$/.test(snippet)
    || /^(?:@[\w-]+\s+[^{}]+|[.#][\w-]+)\s*\{[\s\S]+\}$/.test(snippet)
    || cssDeclaration.test(snippet)
    || cssDisplayKeywords.test(snippet)
    || /^'?(?:\[\s*\{\s*"|\{\s*")[\s\S]*[}\]]'?$/.test(snippet);
}

export function plainLabel(text: string): string {
  if (isCompleteSnippet(text)) return text;
  return text.replace(inlineUnlabeled, (part) => part.startsWith('`') ? part.slice(1, -1) : part);
}

// Register markup first so the CSS and JavaScript grammars can extend it.
for (const grammar of [markup, css, javascript, java, json]) {
  refractor.register(grammar);
}
refractor.alias({ javascript: ['mjs', 'cjs', 'ecmascript'], markup: ['xhtml'] });

export interface CodeToken {
  /** Inclusive UTF-16 offset in the original code. */
  start: number;
  /** Exclusive UTF-16 offset in the original code. */
  end: number;
  className: string;
}

const plainLanguages = new Set(['plain', 'plaintext', 'text', 'txt', 'none', 'nohighlight', 'http']);

const httpMessage = /^(?:[A-Z]+ \S+ HTTP\/\d(?:\.\d)?[ \t]*(?:\r?\n|$)|HTTP\/\d(?:\.\d)? (?:\d{3}|\{\{[\w-]+\}\}|over\b)|\{\{[\w-]+\}\}\r?\nHost:[ \t])/;

/** Some shipped HTTP examples use the HTML label because they request an HTML page. */
export function displayedCodeLanguage(code: string, language?: string): string | undefined {
  return language === 'html' && httpMessage.test(code.trimStart()) ? 'HTTP' : language;
}

const styledScopes = new Set([
  'annotation',
  'attr-name',
  'attr-value',
  'atrule',
  'boolean',
  'builtin',
  'char',
  'class-name',
  'comment',
  'constant',
  'doctype',
  'entity',
  'function',
  'important',
  'keyword',
  'namespace',
  'number',
  'operator',
  'property',
  'punctuation',
  'regex',
  'selector',
  'string',
  'tag',
  'url',
  'value',
]);

const cssSelector = /^(?:[.#][a-z_-]|:{1,2}[a-z_-]|(?:[a-z][\w-]*)?\[[a-z_-][^\]]*\])[^;{}\r\n]*$/i;

function inferLanguage(code: string): string | undefined {
  if (/^(?:<!--|<!doctype\s|<\/?[a-z][\w:-]*(?=[\s/>])[^>]*>)/i.test(code)) {
    return 'markup';
  }
  if (/^[{[]\s*(?:{\s*)?"[^"\r\n]+"\s*:/.test(code)) {
    return 'json';
  }
  if (
    /^\s*(?:System\.(?:out|err)\.|import\s+javax?\.|(?:public|private|protected)\s+(?:static\s+)?(?:class|interface|record|void)\s|(?:int|double|boolean|String)\s+\w+\s*[=(;])/m.test(
      code,
    )
  ) {
    return 'java';
  }
  if (
    /\b(?:const|let|var|function)\s+[$\w]+\s*[=(;]|\b(?:document|window|console)\s*\.|=>/.test(code)
  ) {
    return 'javascript';
  }
  if (
    cssSelector.test(code) ||
    /^@(?:media|supports|font-face|import|keyframes|layer|container)\b/.test(code) ||
    /(?:^|[{;])\s*[-a-z][\w-]*:\s*[^;{}\r\n]+[;}]/i.test(code)
  ) {
    return 'css';
  }
}

/** Returns styled, non-overlapping ranges; unstyled parts remain implicit. */
export function highlightCode(code: string, language?: string): CodeToken[] {
  const label =
    language
      ?.trim()
      .toLowerCase()
      .replace(/^language-/, '') ?? '';
  if (!code || plainLanguages.has(label)) return [];

  const trimmed = code.trimStart();
  const selectorOnly = cssSelector.test(trimmed.trimEnd());
  const syntax = refractor.registered(label) ? label : inferLanguage(trimmed);
  if (!syntax) return [];

  // Prism needs the opening brace to recognize a standalone CSS selector.
  const source = syntax === 'css' && selectorOnly ? `${code} {}` : code;
  const tokens: CodeToken[] = [];
  let start = 0;

  function collect(nodes: readonly SyntaxNode[], className = ''): boolean {
    for (const node of nodes) {
      if (node.type === 'element') {
        const scopes = node.properties.className;
        const childClassName = Array.isArray(scopes)
          ? scopes
              .filter((scope) => typeof scope === 'string' && styledScopes.has(scope))
              .map((scope) => `syntax-${scope}`)
              .join(' ')
          : '';
        if (!collect(node.children, childClassName)) return false;
      } else if (node.type === 'text') {
        if (!source.startsWith(node.value, start)) return false;
        const end = Math.min(start + node.value.length, code.length);
        if (className && start < end) tokens.push({ start, end, className });
        start += node.value.length;
      }
    }

    return true;
  }

  return collect(refractor.highlight(source, syntax).children) && start === source.length
    ? tokens
    : [];
}

/**
 * Language-aware tokenising for typed code answers.
 *
 * Two answers are the same code when their token lists match, so spacing and
 * the language's case or quote conventions never decide a grade, while every
 * name, literal, and operator still does. Unknown languages compare trimmed text.
 */

const JAVA_TOKENS =
  /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[\p{L}_$][\p{L}\p{N}_$]*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFdDlL]?|>>>=|>>>|>>=|<<=|==|!=|<=|>=|&&|\|\||\+\+|--|->|::|\.\.\.|<<|>>|[+\-*/%&|^]=|\/\/|\/\*|\*\/|\S/gu;

const JS_TOKENS =
  /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[\p{L}_$][\p{L}\p{N}_$]*|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?n?|>>>=|===|!==|\*\*=|\?\?=|\.\.\.|>>>|>>=|<<=|=>|\?\?|\?\.|\*\*|==|!=|<=|>=|&&=|\|\|=|&&|\|\||\+\+|--|<<|>>|[+\-*/%&|^]=|\/\/|\/\*|\*\/|\S/gu;

const CSS_TOKENS =
  /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[0-9a-zA-Z]+|-?(?:\d+\.?\d*|\.\d+)(?:[a-zA-Z]+|%)?|-?-?[a-zA-Z_][\w-]*|\S/g;

/** A quoted string with no quote characters inside, written with double quotes. */
function normaliseQuotes(token: string): string {
  const quote = token[0];
  if ((quote !== '"' && quote !== "'") || token.length < 2 || token.at(-1) !== quote) return token;
  const inner = token.slice(1, -1);
  return /["'`]/.test(inner) ? token : `"${inner}"`;
}

function cssTokens(code: string): string[] {
  const raw = code.replace(/\/\*[\s\S]*?\*\//g, ' ').match(CSS_TOKENS) ?? [];
  let depth = 0;
  const tokens = raw.map((token, index) => {
    if (token === '{') depth += 1;
    if (token === '}') depth = Math.max(0, depth - 1);
    if (token.startsWith('"') || token.startsWith("'")) return normaliseQuotes(token);
    // Selectors keep the case of class and ID names; everything else is case-insensitive.
    const previous = raw[index - 1];
    if (depth === 0 && (previous === '.' || token.startsWith('#'))) return token;
    return token.toLowerCase();
  });
  return tokens.filter((token, index) => token !== ';' || (index + 1 < tokens.length && tokens[index + 1] !== '}'));
}

const HTML_ATTRIBUTE = /([^\s"'=<>/`]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/y;

/** Attribute tokens from `source` starting at `start`; stops at the first non-attribute. */
function readAttributes(source: string, start: number): { tokens: string[]; end: number } {
  const tokens: string[] = [];
  let position = start;
  for (;;) {
    while (position < source.length && /\s/.test(source[position])) position += 1;
    HTML_ATTRIBUTE.lastIndex = position;
    const match = HTML_ATTRIBUTE.exec(source);
    if (!match) return { tokens, end: position };
    const value = match[2];
    const unquoted = value === undefined ? undefined : /^["']/.test(value) ? value.slice(1, -1) : value;
    tokens.push(unquoted === undefined ? match[1].toLowerCase() : `${match[1].toLowerCase()}="${unquoted}"`);
    position = HTML_ATTRIBUTE.lastIndex;
  }
}

function htmlTokens(code: string): string[] {
  const source = code.replace(/<!--[\s\S]*?-->/g, '');
  if (!source.includes('<')) {
    const { tokens, end } = readAttributes(source, 0);
    if (tokens.length > 0 && source.slice(end).trim() === '') return tokens;
  }
  const tokens: string[] = [];
  const tag = /<(\/?)([A-Za-z][\w-]*)/g;
  let position = 0;
  const pushText = (text: string) => {
    const collapsed = text.replace(/\s+/g, ' ').trim();
    if (collapsed !== '') tokens.push(`text:${collapsed}`);
  };
  for (let match = tag.exec(source); match; match = tag.exec(source)) {
    pushText(source.slice(position, match.index));
    tokens.push(`<${match[1]}${match[2].toLowerCase()}`);
    const attributes = readAttributes(source, tag.lastIndex);
    tokens.push(...attributes.tokens);
    const close = /^\s*(\/?>)/.exec(source.slice(attributes.end));
    position = attributes.end + (close ? close[0].length : 0);
    if (close) tokens.push(close[1]);
    tag.lastIndex = position;
  }
  pushText(source.slice(position));
  return tokens;
}

export function codeTokens(language: string | undefined, code: string): string[] {
  switch (language?.toLowerCase()) {
    case 'java':
      return code.match(JAVA_TOKENS) ?? [];
    case 'javascript':
    case 'js':
      return (code.match(JS_TOKENS) ?? []).map(normaliseQuotes);
    case 'css':
      return cssTokens(code);
    case 'html':
      return htmlTokens(code);
    default:
      return [code.trim()];
  }
}

export function sameCode(language: string | undefined, expected: string, value: string): boolean {
  const left = codeTokens(language, expected);
  const right = codeTokens(language, value);
  return left.length === right.length && left.every((token, index) => token === right[index]);
}

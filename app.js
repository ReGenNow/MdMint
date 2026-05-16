const els = {
  input: document.getElementById('markdownInput'),
  preview: document.getElementById('preview'),
  source: document.getElementById('htmlSource'),
  htmlHighlight: document.getElementById('htmlHighlight'),
  htmlStudio: document.getElementById('htmlStudio'),
  htmlFrame: document.getElementById('htmlFrame'),
  sideHtmlFrame: document.getElementById('sideHtmlFrame'),
  htmlEditPreview: document.getElementById('htmlEditPreview'),
  workspace: document.querySelector('.workspace'),
  styleTarget: document.getElementById('styleTarget'),
  styleColor: document.getElementById('styleColor'),
  stylePreset: document.getElementById('stylePreset'),
  fileInput: document.getElementById('fileInput'),
  docName: document.getElementById('docName'),
  editorTitle: document.getElementById('editorTitle'),
  previewTitle: document.getElementById('previewTitle'),
  themeToggle: document.getElementById('themeToggle'),
  wordCount: document.getElementById('wordCount'),
  lineCount: document.getElementById('lineCount'),
  toast: document.getElementById('toast'),
  showcase: document.getElementById('showcase'),
  showcaseFrame: document.getElementById('showcaseFrame'),
  showcaseName: document.getElementById('showcaseName'),
  healthPanel: document.getElementById('healthPanel'),
  healthBody: document.getElementById('healthBody'),
  themeGallery: document.getElementById('themeGallery'),
  tableTools: document.getElementById('tableTools'),
  tableStatus: document.getElementById('tableStatus'),
  slidesMode: document.getElementById('slidesMode'),
  slidesCanvas: document.getElementById('slidesCanvas'),
  slidesCount: document.getElementById('slidesCount'),
  zoomOutSlide: document.getElementById('zoomOutSlide'),
  fitSlide: document.getElementById('fitSlide'),
  zoomInSlide: document.getElementById('zoomInSlide'),
  commandPalette: document.getElementById('commandPalette'),
  commandInput: document.getElementById('commandInput'),
  commandList: document.getElementById('commandList')
};

const STORAGE_KEY = 'mdmint.document.v1';
const NAME_KEY = 'mdmint.filename.v1';
const THEME_KEY = 'mdmint.theme.v1';
const HTML_KEY = 'mdmint.html.v1';
const HTML_OVERRIDE_KEY = 'mdmint.htmlOverride.v1';
const AI_ENDPOINT_KEY = 'mdmint.ai.endpoint';
const AI_MODEL_KEY = 'mdmint.ai.model';
const DEFAULT_AI_ENDPOINT = 'http://localhost:1234/v1/chat/completions';
const DEFAULT_AI_MODEL = 'local-model';
const THEMES = ['system', 'light', 'dark'];

const STYLE_TARGETS = {
  accent: '--mf-accent',
  pageBg: '--mf-page-bg',
  paperBg: '--mf-paper-bg',
  text: '--mf-text',
  heading: '--mf-heading',
  rule: '--mf-rule',
  quoteLine: '--mf-quote-line',
  quoteBg: '--mf-quote-bg',
  tableHead: '--mf-table-head',
  tableStripe: '--mf-table-stripe',
  codeBg: '--mf-code-bg',
  codePanel: '--mf-code-panel'
};

const STYLE_PRESETS = {
  clean: {
    '--mf-page-bg': '#f7faf7',
    '--mf-paper-bg': '#ffffff',
    '--mf-text': '#1c2420',
    '--mf-heading': '#075b4d',
    '--mf-accent': '#0d7a67',
    '--mf-rule': '#d8dfd8',
    '--mf-quote-line': '#b7791f',
    '--mf-quote-bg': '#fff8ed',
    '--mf-table-head': '#20312b',
    '--mf-table-stripe': '#f7faf7',
    '--mf-code-bg': '#edf2ee',
    '--mf-code-panel': '#18211d'
  },
  night: {
    '--mf-page-bg': '#0f1411',
    '--mf-paper-bg': '#151b17',
    '--mf-text': '#edf8f1',
    '--mf-heading': '#8de0cb',
    '--mf-accent': '#2fbf9d',
    '--mf-rule': '#33443a',
    '--mf-quote-line': '#d6a95d',
    '--mf-quote-bg': '#281f12',
    '--mf-table-head': '#08251f',
    '--mf-table-stripe': '#1b241f',
    '--mf-code-bg': '#20312b',
    '--mf-code-panel': '#090e0b'
  },
  ocean: {
    '--mf-page-bg': '#eef7fb',
    '--mf-paper-bg': '#ffffff',
    '--mf-text': '#17212b',
    '--mf-heading': '#0f4c81',
    '--mf-accent': '#2563eb',
    '--mf-rule': '#c9d8e5',
    '--mf-quote-line': '#0ea5e9',
    '--mf-quote-bg': '#e0f2fe',
    '--mf-table-head': '#0f3761',
    '--mf-table-stripe': '#f0f7ff',
    '--mf-code-bg': '#e8f1fb',
    '--mf-code-panel': '#0d1b2a'
  },
  executive: {
    '--mf-page-bg': '#f4f5f7',
    '--mf-paper-bg': '#ffffff',
    '--mf-text': '#171923',
    '--mf-heading': '#111827',
    '--mf-accent': '#4f46e5',
    '--mf-rule': '#d6dae1',
    '--mf-quote-line': '#6b7280',
    '--mf-quote-bg': '#f3f4f6',
    '--mf-table-head': '#1f2937',
    '--mf-table-stripe': '#f8fafc',
    '--mf-code-bg': '#eef2ff',
    '--mf-code-panel': '#111827'
  },
  warm: {
    '--mf-page-bg': '#fff8f0',
    '--mf-paper-bg': '#ffffff',
    '--mf-text': '#2b2118',
    '--mf-heading': '#8a3f15',
    '--mf-accent': '#c2410c',
    '--mf-rule': '#ead8c2',
    '--mf-quote-line': '#b7791f',
    '--mf-quote-bg': '#fff2dc',
    '--mf-table-head': '#5f2d12',
    '--mf-table-stripe': '#fff9ed',
    '--mf-code-bg': '#f7eadb',
    '--mf-code-panel': '#24170f'
  }
};

const SNIPPETS = {
  cover: `# Project Title

**Prepared for:** Team / Client
**Prepared by:** Your name
**Date:** ${new Date().toLocaleDateString()}

## Executive Summary

Write the short version here.
`,
  meeting: `## Meeting Notes

| Topic | Owner | Decision | Follow-up |
| --- | --- | --- | --- |
|  |  |  |  |

### Action Items

- [ ] 
`,
  decision: `## Decision Log

| Date | Decision | Owner | Status |
| --- | --- | --- | --- |
| ${new Date().toLocaleDateString()} |  |  | Proposed |
`,
  timeline: `## Timeline

| Phase | Date | Milestone | Notes |
| --- | --- | --- | --- |
| Discovery |  |  |  |
| Build |  |  |  |
| Review |  |  |  |
| Launch |  |  |  |
`,
  api: `## API Checklist

| Endpoint | Method | Payload | Response | Notes |
| --- | --- | --- | --- | --- |
| /example | GET | None | 200 OK |  |
`,
  code: `\`\`\`python
def main():
    print("Hello from MdMint")

if __name__ == "__main__":
    main()
\`\`\`
`
};

const REPORT_PACK = `# Executive Project Brief

**Prepared for:** Team / Client
**Prepared by:** Your name
**Date:** ${new Date().toLocaleDateString()}

## Executive Summary

Summarize the goal, decision, and next step in three to five lines.

## Key Outcomes

| Outcome | Business Value | Owner | Status |
| --- | --- | --- | --- |
|  |  |  | On track |
|  |  |  | Needs review |

## Timeline

| Phase | Date | Milestone | Notes |
| --- | --- | --- | --- |
| Discovery |  |  |  |
| Build |  |  |  |
| Review |  |  |  |
| Launch |  |  |  |

## Decision Log

| Date | Decision | Reason | Owner |
| --- | --- | --- | --- |
| ${new Date().toLocaleDateString()} |  |  |  |

## Risks And Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
|  |  |  |

## Technical Notes

\`\`\`python
def validate_payload(payload):
    return {"ok": True, "items": len(payload)}
\`\`\`

## Next Actions

- [ ] Confirm owner.
- [ ] Finalize timeline.
- [ ] Send executive summary.
`;

let htmlOverride = false;
let activeView = 'preview';
let pickedFrameElement = null;
let pickedFrameOutline = '';
let pickedFrameOutlineOffset = '';
let slides = [];
let slideIndex = 0;
let slideZoom = 1;
let commandIndex = 0;

const starterMarkdown = `# Trendsi API - Meeting Notes

## Immediate Ask

| Priority | Request | Why It Matters |
| --- | --- | --- |
| High | Webhook support for product and inventory changes | Removes fragile polling and missed updates |
| High | Stable variant IDs and inventory fields | Keeps storefront data trustworthy |
| Medium | Better rate limit headers | Makes sync jobs predictable |

## Notes

> Keep the meeting focused on API reliability, inventory sync, and webhook delivery.

### Action Items

- Confirm current API limits.
- Ask for product update webhook examples.
- Request a sandbox payload for variants and inventory.

\`\`\`text
Bring this to the meeting.
The webhook ask alone justifies the call.
\`\`\`
`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function inlineMarkdown(value) {
  let text = escapeHtml(value);
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  return text;
}

function protectTokens(text, rules, decorate) {
  const tokens = [];
  let output = text;
  rules.forEach(([regex, cls]) => {
    output = output.replace(regex, (match) => {
      const id = tokens.length;
      tokens.push(`<span class="${cls}">${match}</span>`);
      return `\u0000${id}\u0000`;
    });
  });
  output = decorate(output);
  return output.replace(/\u0000(\d+)\u0000/g, (_, id) => tokens[Number(id)]);
}

function detectLanguage(code) {
  const text = code.trim();
  if (!text) return 'text';
  if (/^</.test(text) && /<\/?[a-z][\s\S]*>/i.test(text)) return 'html';
  try {
    JSON.parse(text);
    return 'json';
  } catch {
    // Keep checking cheaper language signatures.
  }
  if (/^\s*[{.#@]?[a-z0-9_ .:#,[\]="'>-]+\s*\{[\s\S]*:[\s\S]*\}/i.test(text)) return 'css';
  if (/\b(def|elif|except|lambda|print)\b|^\s*from\s+\w+\s+import\s+/m.test(text)) return 'python';
  if (/\busing\s+System\b|\bnamespace\s+\w+|Console\.Write(Line)?\(/.test(text)) return 'csharp';
  if (/#include\s*<|std::|\bint\s+main\s*\(/.test(text)) return 'cpp';
  if (/\b(fn|impl|trait|crate|pub|let\s+mut)\b|println!\s*\(/.test(text)) return 'rust';
  if (/\b(import\s+Swift|func\s+\w+\s*\(|var\s+\w+\s*:|let\s+\w+\s*=)/.test(text)) return 'swift';
  if (/\b(function|const|let|=>|console\.log|document\.)\b/.test(text)) return 'javascript';
  if (/^\s*#!.*\b(bash|sh|zsh)\b|\b(echo|sudo|grep|awk|sed|curl|ssh)\b/.test(text)) return 'bash';
  if (/\b(SELECT|INSERT|UPDATE|DELETE|FROM|WHERE|JOIN|CREATE TABLE)\b/i.test(text)) return 'sql';
  return 'text';
}

function normalizeLanguage(lang, code) {
  const key = String(lang || '').trim().toLowerCase();
  const aliases = {
    c: 'cpp',
    'c++': 'cpp',
    cs: 'csharp',
    'c#': 'csharp',
    js: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    py: 'python',
    rb: 'ruby',
    rs: 'rust',
    sh: 'bash',
    shell: 'bash',
    zsh: 'bash',
    html: 'html',
    xml: 'html',
    json: 'json',
    css: 'css',
    sql: 'sql',
    swift: 'swift',
    text: 'text',
    txt: 'text'
  };
  return aliases[key] || key || detectLanguage(code);
}

function highlightHtmlCode(code) {
  const escaped = escapeHtml(code);
  return escaped.replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([a-zA-Z][\w:-]*)([\s\S]*?)(&gt;)/g, (match, comment, open, tag, attrs, close) => {
    if (comment) return `<span class="tok-comment">${comment}</span>`;
    const markedAttrs = attrs.replace(/([\w:-]+)(=)(&quot;.*?&quot;|&#039;.*?&#039;)/g, '<span class="tok-attr">$1</span><span class="tok-punc">$2</span><span class="tok-string">$3</span>');
    return `<span class="tok-punc">${open}</span><span class="tok-tag">${tag}</span>${markedAttrs}<span class="tok-punc">${close}</span>`;
  });
}

function highlightCssCode(code) {
  return protectTokens(
    escapeHtml(code),
    [
      [/\/\*[\s\S]*?\*\//g, 'tok-comment'],
      [/(&quot;.*?&quot;|&#039;.*?&#039;)/g, 'tok-string'],
      [/(#[0-9a-fA-F]{3,8})\b/g, 'tok-color']
    ],
    (text) => text.replace(/([\w-]+)(\s*:)/g, '<span class="tok-prop">$1</span>$2')
  );
}

function highlightJsonCode(code) {
  return protectTokens(
    escapeHtml(code),
    [[/(&quot;(?:\\.|[^\\])*?&quot;)/g, 'tok-string']],
    (text) => text
      .replace(/\b(true|false|null)\b/g, '<span class="tok-key">$1</span>')
      .replace(/\b-?\d+(?:\.\d+)?\b/g, '<span class="tok-number">$&</span>')
  );
}

function highlightGenericCode(code, lang) {
  const keywordSets = {
    python: 'and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return self True try while with yield',
    javascript: 'async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null return static super switch this throw true try typeof undefined var void while yield',
    typescript: 'abstract any as async await boolean break case catch class const continue default delete do else enum export extends false finally for from function if implements import in interface keyof let namespace never new null number private protected public readonly return static string super switch this throw true try type typeof undefined var void while yield',
    cpp: 'auto bool break case catch char class const constexpr continue default delete do double else enum explicit false float for friend if include inline int long namespace new nullptr operator private protected public return short signed sizeof static std struct switch template this throw true try typedef typename unsigned using virtual void while',
    csharp: 'abstract as async await base bool break case catch class const continue decimal default delegate do double else enum event false finally fixed float for foreach if in int interface internal is lock long namespace new null object out override private protected public readonly ref return sealed static string struct switch this throw true try using var virtual void while',
    rust: 'as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while',
    swift: 'Any as associatedtype break case catch class continue default defer deinit do else enum extension false fileprivate for func guard if import in init inout internal is let nil open operator private protocol public repeat rethrows return self Self static struct subscript super switch throw throws true try typealias var where while',
    bash: 'alias case cd do done elif else esac export fi for function if in local read readonly return set shift then unset until while',
    sql: 'ALTER AND AS ASC BEGIN BY CREATE DELETE DESC DISTINCT DROP FROM GROUP HAVING IN INSERT INTO IS JOIN LEFT LIKE LIMIT NOT NULL ON OR ORDER OUTER PRIMARY RIGHT SELECT SET TABLE UPDATE VALUES WHERE',
    ruby: 'alias and begin break case class def defined do else elsif end ensure false for if in module next nil not or redo rescue retry return self super then true undef unless until when while yield'
  };
  const keywords = keywordSets[lang] || '';
  const keywordPattern = keywords ? new RegExp(`\\b(${keywords.split(/\s+/).join('|')})\\b`, 'g') : null;
  return protectTokens(
    escapeHtml(code),
    [
      [/\/\*[\s\S]*?\*\/|\/\/.*$/gm, 'tok-comment'],
      [/#.*$/gm, lang === 'python' || lang === 'bash' || lang === 'ruby' ? 'tok-comment' : 'tok-punc'],
      [/(&quot;.*?&quot;|&#039;.*?&#039;|`[\s\S]*?`)/g, 'tok-string'],
      [/(#[0-9a-fA-F]{3,8})\b/g, 'tok-color']
    ],
    (text) => {
      let output = text;
      if (keywordPattern) {
        output = output.replace(keywordPattern, '<span class="tok-key">$1</span>');
      }
      return output.replace(/\b-?\d+(?:\.\d+)?\b/g, '<span class="tok-number">$&</span>');
    }
  );
}

function highlightCode(code, lang) {
  if (lang === 'html') return highlightHtmlCode(code);
  if (lang === 'css') return highlightCssCode(code);
  if (lang === 'json') return highlightJsonCode(code);
  if (lang === 'text') return escapeHtml(code);
  return highlightGenericCode(code, lang);
}

function renderCodeBlock(code, lang) {
  const detected = normalizeLanguage(lang, code);
  return `<pre class="code-block" data-lang="${escapeHtml(detected)}"><button type="button" class="code-copy">Copy</button><code data-lang="${escapeHtml(detected)}">${highlightCode(code, detected)}</code></pre>`;
}

function isTableDivider(line) {
  return /^\s*\|?[\s:-]+\|[\s|:-]+\|?\s*$/.test(line);
}

function isTableLine(line) {
  return line.includes('|') && line.trim().split('|').length >= 3;
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  return row.split('|').map((cell) => cell.trim());
}

function renderTable(lines) {
  const rows = lines.filter((line) => !isTableDivider(line)).map(splitTableRow);
  if (!rows.length) return '';
  const [head, ...body] = rows;
  const header = `<thead><tr>${head.map((cell) => `<th>${inlineMarkdown(cell)}</th>`).join('')}</tr></thead>`;
  const bodyRows = body.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join('')}</tr>`).join('');
  return `<table>${header}<tbody>${bodyRows}</tbody></table>`;
}

function slugifyHeading(value) {
  return String(value)
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section';
}

function createHeadingSlugger() {
  const seen = new Map();
  return (value) => {
    const base = slugifyHeading(value);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
}

function removeExistingTableOfContents(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((line) => /^#{1,6}\s+Table of Contents\s*$/i.test(line.trim()));
  if (start === -1) return markdown;

  let end = start + 1;
  while (end < lines.length) {
    const trimmed = lines[end].trim();
    if (!trimmed || /^\s*[-*]\s+/.test(lines[end])) {
      end += 1;
      continue;
    }
    break;
  }

  return [...lines.slice(0, start), ...lines.slice(end)].join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
}

function renderBlocks(markdown, slugger = createHeadingSlugger()) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const code = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1;
      html.push(renderCodeBlock(code.join('\n'), lang));
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      html.push('<hr>');
      i += 1;
      continue;
    }

    if (/^#{1,6}\s/.test(trimmed)) {
      const level = trimmed.match(/^#+/)[0].length;
      const text = trimmed.replace(/^#{1,6}\s+/, '');
      html.push(`<h${level} id="${slugger(text)}">${inlineMarkdown(text)}</h${level}>`);
      i += 1;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quote.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      html.push(`<blockquote>${renderBlocks(quote.join('\n'), slugger)}</blockquote>`);
      continue;
    }

    if (isTableLine(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const table = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && isTableLine(lines[i])) {
        table.push(lines[i]);
        i += 1;
      }
      html.push(renderTable(table));
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      html.push(`<ul>${items.map((item) => `<li>${inlineMarkdown(item)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      html.push(`<ol>${items.map((item) => `<li>${inlineMarkdown(item)}</li>`).join('')}</ol>`);
      continue;
    }

    const paragraph = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,6}\s/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('```') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>') &&
      !(isTableLine(lines[i]) && i + 1 < lines.length && isTableDivider(lines[i + 1]))
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
  }

  return html.join('\n');
}

function exportStyles() {
  return `:root {
  --mf-page-bg: #f7faf7;
  --mf-paper-bg: #ffffff;
  --mf-text: #1c2420;
  --mf-heading: #075b4d;
  --mf-accent: #0d7a67;
  --mf-rule: #d8dfd8;
  --mf-quote-line: #b7791f;
  --mf-quote-bg: #fff8ed;
  --mf-table-head: #20312b;
  --mf-table-stripe: #f7faf7;
  --mf-code-bg: #edf2ee;
  --mf-code-panel: #18211d;
  --mf-code-text: #f1f6ef;
}

body {
  margin: 0;
  padding: 32px;
  background: var(--mf-page-bg);
  color: var(--mf-text);
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.62;
}

main {
  max-width: 980px;
  margin: auto;
  padding: 34px;
  border: 1px solid var(--mf-rule);
  border-radius: 10px;
  background: var(--mf-paper-bg);
  box-shadow: 0 14px 38px rgba(28, 36, 32, 0.12);
}

h1 {
  padding-bottom: 12px;
  border-bottom: 3px solid var(--mf-accent);
}

h2 {
  margin-top: 34px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--mf-rule);
}

h3 {
  color: var(--mf-heading);
}

a {
  color: var(--mf-heading);
  font-weight: 700;
}

code {
  padding: 2px 5px;
  border-radius: 5px;
  background: var(--mf-code-bg);
}

pre {
  position: relative;
  overflow: auto;
  padding: 16px;
  border-radius: 8px;
  background: var(--mf-code-panel);
  color: var(--mf-code-text);
}

pre.code-block {
  padding-top: 34px;
}

.code-copy {
  position: absolute;
  top: 8px;
  left: 10px;
  height: 22px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  padding: 0 8px;
  background: rgba(255, 255, 255, 0.08);
  color: #d7f3e8;
  cursor: pointer;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 11px;
  font-weight: 700;
}

.code-copy:hover,
.code-copy:focus {
  background: rgba(255, 255, 255, 0.16);
  outline: none;
}

pre.code-block::before {
  content: attr(data-lang);
  position: absolute;
  top: 8px;
  right: 10px;
  padding: 2px 7px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  color: #b7c9c1;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

pre code {
  padding: 0;
  background: transparent;
  color: inherit;
}

blockquote {
  margin-left: 0;
  padding: 12px 16px;
  border-left: 5px solid var(--mf-quote-line);
  border-radius: 0 8px 8px 0;
  background: var(--mf-quote-bg);
}

table {
  width: 100%;
  margin: 0 0 16px;
  border: 1px solid var(--mf-rule);
  border-collapse: collapse;
}

th {
  background: var(--mf-table-head);
  color: #ffffff;
  text-align: left;
}

th,
td {
  padding: 9px 10px;
  border: 1px solid var(--mf-rule);
  vertical-align: top;
}

tr:nth-child(even) td {
  background: var(--mf-table-stripe);
}

.tok-comment { color: #7f9289; }
.tok-key { color: #c792ea; }
.tok-string { color: #ecc48d; }
.tok-number,
.tok-color { color: #f78c6c; }
.tok-tag,
.tok-type { color: #82aaff; }
.tok-attr,
.tok-prop { color: #addb67; }
.tok-punc { color: #89ddff; }`;
}

function exportScripts() {
  return `<script>
document.addEventListener('click', async function (event) {
  var button = event.target.closest('.code-copy');
  if (!button) return;
  var code = button.parentElement.querySelector('code');
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code.innerText);
    button.textContent = 'Copied';
    setTimeout(function () { button.textContent = 'Copy'; }, 1200);
  } catch (error) {
    button.textContent = 'Select';
    setTimeout(function () { button.textContent = 'Copy'; }, 1200);
  }
});
</script>`;
}

function fullHtml(markdown) {
  const body = renderBlocks(markdown);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(currentName().replace(/\.(md|markdown|txt|html|htm)$/i, '') || 'MdMint Export')}</title>
  <style>
${exportStyles()}
  </style>
</head>
<body>
  <main>
${body}
  </main>
${exportScripts()}
</body>
</html>
`;
}

function cleanFilename(name) {
  return String(name || '').trim().replace(/[\\/:*?"<>|]+/g, '-');
}

function normalizeFilename(name, fallbackExtension = 'md', forceExtension = false) {
  const extension = fallbackExtension.replace(/^\./, '');
  let clean = cleanFilename(name);
  if (!clean) clean = `notes.${extension}`;

  if (forceExtension) {
    clean = clean.replace(/\.[a-z0-9]+$/i, '');
    return `${clean}.${extension}`;
  }

  if (!/\.[a-z0-9]+$/i.test(clean)) {
    clean = `${clean}.${extension}`;
  }

  return clean;
}

function currentName() {
  const typedName = cleanFilename(els.docName.value);
  return typedName || localStorage.getItem(NAME_KEY) || 'notes.md';
}

function setName(name) {
  const normalized = normalizeFilename(name, 'md');
  localStorage.setItem(NAME_KEY, normalized);
  els.docName.value = normalized;
}

function baseName() {
  return currentName().replace(/\.(md|markdown|txt|html|htm)$/i, '') || 'mdmint-document';
}

function fileKind(filename) {
  const extension = (filename.match(/\.([a-z0-9]+)$/i) || [])[1];
  if (extension === 'html' || extension === 'htm') return 'html';
  if (extension === 'txt') return 'txt';
  return 'md';
}

function contentForKind(kind) {
  if (kind === 'html') return currentExportHtml();
  return els.input.value;
}

function typeForKind(kind) {
  if (kind === 'html') return 'text/html';
  if (kind === 'txt') return 'text/plain';
  return 'text/markdown';
}

function suggestedName(kind) {
  const extension = kind === 'html' ? 'html' : kind === 'txt' ? 'txt' : 'md';
  return normalizeFilename(`${baseName()}.${extension}`, extension, true);
}

function promptForName(message, fallback, extension, forceExtension = false) {
  const value = window.prompt(message, fallback);
  if (value === null) return null;
  return normalizeFilename(value, extension, forceExtension);
}

function updateHtmlHighlight() {
  els.htmlHighlight.innerHTML = highlightHtmlCode(els.source.value) + '\n';
}

function syncHtmlHighlightScroll() {
  els.htmlHighlight.scrollTop = els.source.scrollTop;
  els.htmlHighlight.scrollLeft = els.source.scrollLeft;
}

function ensureEditableHtml() {
  if (!htmlOverride) {
    els.source.value = fullHtml(els.input.value);
  }
}

function setStyleVarInHtml(html, variable, value) {
  const escapedVar = variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const existing = new RegExp(`(${escapedVar}\\s*:\\s*)#[0-9a-fA-F]{3,8}(\\s*;)`);
  if (existing.test(html)) {
    return html.replace(existing, `$1${value}$2`);
  }
  if (/:root\s*\{/.test(html)) {
    return html.replace(/(:root\s*\{)/, `$1\n  ${variable}: ${value};`);
  }
  if (/<style\b[^>]*>/i.test(html)) {
    return html.replace(/<style\b[^>]*>/i, (match) => `${match}\n:root {\n  ${variable}: ${value};\n}\n`);
  }
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `<style>\n:root {\n  ${variable}: ${value};\n}\n</style>\n</head>`);
  }
  return `<style>\n:root {\n  ${variable}: ${value};\n}\n</style>\n${html}`;
}

function normalizeHexColor(value) {
  const color = String(value || '').trim();
  if (/^#[0-9a-fA-F]{3}$/.test(color)) {
    return `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`;
  }
  return /^#[0-9a-fA-F]{6}$/.test(color) ? color : '#0d7a67';
}

function getStyleVarFromHtml(variable) {
  const escapedVar = variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = els.source.value.match(new RegExp(`${escapedVar}\\s*:\\s*(#[0-9a-fA-F]{3,8})`, 'i'));
  return normalizeHexColor(match ? match[1] : STYLE_PRESETS.clean[variable] || '#0d7a67');
}

function updateStyleColorFromSource() {
  const variable = STYLE_TARGETS[els.styleTarget.value];
  if (!variable) return;
  els.styleColor.value = getStyleVarFromHtml(variable);
}

function setActivePresetCard(name) {
  document.querySelectorAll('[data-preset-card]').forEach((card) => {
    card.classList.toggle('active', card.dataset.presetCard === name);
  });
}

function applyStyleVariable(color) {
  const variable = STYLE_TARGETS[els.styleTarget.value];
  if (!variable) return;
  ensureEditableHtml();
  els.source.value = setStyleVarInHtml(els.source.value, variable, color);
  els.stylePreset.value = '';
  setActivePresetCard('');
  setHtmlOverride(true);
  updateHtmlHighlight();
  updateHtmlFrame(els.source.value);
  setView(activeView === 'source' ? 'source' : 'design');
}

function applyStylePreset(name) {
  const preset = STYLE_PRESETS[name];
  if (!preset) return;
  ensureEditableHtml();
  let html = els.source.value;
  Object.entries(preset).forEach(([variable, value]) => {
    html = setStyleVarInHtml(html, variable, value);
  });
  els.source.value = html;
  els.stylePreset.value = name;
  setActivePresetCard(name);
  setHtmlOverride(true);
  updateStyleColorFromSource();
  updateHtmlHighlight();
  updateHtmlFrame(els.source.value);
  setView(activeView === 'source' ? 'source' : 'design');
  toast(`Preset applied: ${name}`);
}

function formatCssBlock(css) {
  return css
    .replace(/\/\*/g, '\n/*')
    .replace(/\*\//g, '*/\n')
    .replace(/\s*{\s*/g, ' {\n  ')
    .replace(/;\s*/g, ';\n  ')
    .replace(/\s*}\s*/g, '\n}\n\n')
    .replace(/\n\s*\n\s*\n/g, '\n\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function formatJsBlock(js) {
  let prepared = js
    .replace(/;\s*/g, ';\n')
    .replace(/\{\s*/g, '{\n')
    .replace(/\}\s*/g, '\n}\n')
    .replace(/\n\s*\n/g, '\n');

  let depth = 0;
  return prepared.split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (/^[})\]]/.test(line)) depth = Math.max(depth - 1, 0);
      const formatted = `${'  '.repeat(depth)}${line}`;
      if (/[{([]$/.test(line)) depth += 1;
      return formatted;
    })
    .join('\n')
    .trim();
}

function formatHtml(html) {
  const protectedBlocks = [];
  let working = html.replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, (block, tagName) => {
    const id = protectedBlocks.length;
    const tag = tagName.toLowerCase();
    const open = block.match(new RegExp(`^<${tag}\\b[^>]*>`, 'i'))?.[0] || `<${tag}>`;
    const close = `</${tag}>`;
    const body = block.replace(new RegExp(`^<${tag}\\b[^>]*>`, 'i'), '').replace(new RegExp(`</${tag}>$`, 'i'), '');
    const formatted = tag === 'style' ? formatCssBlock(body) : formatJsBlock(body);
    protectedBlocks.push(`${open}\n${formatted}\n${close}`);
    return `%%%PROTECTED_BLOCK_${id}%%%`;
  });

  working = working
    .replace(/>\s*</g, '>\n<')
    .replace(/(%%%PROTECTED_BLOCK_\d+%%%)/g, '\n$1\n');

  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i;
  let depth = 0;
  const lines = working.split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (/^<\/\w/.test(line)) depth = Math.max(depth - 1, 0);
      const formatted = `${'  '.repeat(depth)}${line}`;
      const isOpening = /^<([a-z][\w:-]*)(\s|>)/i.test(line);
      const isClosingSameLine = /<\/[a-z][\w:-]*>$/.test(line);
      const isVoid = /^<([a-z][\w:-]*)/i.test(line) && voidTags.test(line.slice(1));
      const isSpecial = /^<!|^<\?/.test(line);
      if (isOpening && !isClosingSameLine && !isVoid && !isSpecial) depth += 1;
      return formatted;
    });

  return lines.join('\n').replace(/^(\s*)%%%PROTECTED_BLOCK_(\d+)%%%$/gm, (_, indent, id) => {
    return protectedBlocks[Number(id)].split('\n').map((line) => `${indent}${line}`).join('\n');
  });
}

function formatHtmlSource() {
  const nextView = activeView === 'source' ? 'source' : 'design';
  ensureEditableHtml();
  els.source.value = formatHtml(els.source.value);
  setHtmlOverride(true);
  updateHtmlHighlight();
  updateHtmlFrame(els.source.value);
  setView(nextView);
  toast('HTML formatted');
}

function insertSnippet(name) {
  const snippet = SNIPPETS[name];
  if (!snippet) return;
  if (activeView === 'source') setView('preview');
  const start = els.input.selectionStart;
  const end = els.input.selectionEnd;
  const before = els.input.value.slice(0, start);
  const after = els.input.value.slice(end);
  const spacerBefore = before && !before.endsWith('\n\n') ? '\n\n' : '';
  const spacerAfter = after && !after.startsWith('\n') ? '\n\n' : '';
  const insertion = `${spacerBefore}${snippet}${spacerAfter}`;
  els.input.value = `${before}${insertion}${after}`;
  const cursor = before.length + insertion.length;
  els.input.selectionStart = els.input.selectionEnd = cursor;
  setHtmlOverride(false);
  render();
  els.input.focus();
  toast('Block inserted');
}

function extractHeadings(markdown, maxLevel = 3) {
  const slugger = createHeadingSlugger();
  return markdown.split('\n')
    .map((line) => {
      const match = line.match(/^(#{1,6})\s+(.+)$/);
      if (!match) return null;
      const text = match[2].replace(/\[[^\]]+\]\([^)]+\)/g, '').trim();
      if (/^table of contents$/i.test(text)) return null;
      const level = match[1].length;
      const slug = slugger(text);
      if (level > maxLevel) return null;
      return {
        level,
        text,
        slug
      };
    })
    .filter(Boolean);
}

function addTableOfContents() {
  const markdownWithoutToc = removeExistingTableOfContents(els.input.value);
  let headings = extractHeadings(markdownWithoutToc, 2);
  if (headings.length < 4) headings = extractHeadings(markdownWithoutToc, 3);
  if (!headings.length) {
    toast('No headings found');
    return;
  }
  const visibleHeadings = headings.slice(0, 32);
  const hiddenCount = Math.max(0, headings.length - visibleHeadings.length);

  const toc = [
    '## Table of Contents',
    '',
    ...visibleHeadings.map((heading) => `${'  '.repeat(Math.max(heading.level - 1, 0))}- [${heading.text}](#${heading.slug})`),
    ...(hiddenCount ? [`- ${hiddenCount} more headings kept out of the TOC for readability.`] : []),
    ''
  ].join('\n');

  let markdown = markdownWithoutToc;
  const firstHeading = markdown.match(/^# .+$/m);
  if (firstHeading) {
    const index = firstHeading.index + firstHeading[0].length;
    markdown = `${markdown.slice(0, index)}\n\n${toc}${markdown.slice(index).replace(/^\n+/, '\n\n')}`;
  } else {
    markdown = `${toc}\n${markdown}`;
  }

  els.input.value = markdown.trimEnd() + '\n';
  setHtmlOverride(false);
  render();
  toast('Table of contents added');
}

function buildReportPack() {
  const current = els.input.value.trim();
  if (!current || current === starterMarkdown.trim()) {
    els.input.value = REPORT_PACK;
  } else {
    const suffix = current.endsWith('\n') ? '\n' : '\n\n';
    els.input.value = `${els.input.value}${suffix}---\n\n${REPORT_PACK}`;
  }
  setName(currentName() === 'notes.md' ? 'executive-brief.md' : currentName());
  setHtmlOverride(false);
  render();
  applyStylePreset('executive');
  setView('design');
  toast('Report pack built');
}

function autoDesignDocument() {
  if (!els.input.value.trim()) {
    els.input.value = REPORT_PACK;
  } else {
    els.input.value = polishMarkdown(els.input.value);
  }
  setHtmlOverride(false);
  render();
  applyStylePreset('executive');
  formatHtmlSource();
  setView('design');
  toast('Auto design applied');
}

function openShowcase() {
  els.showcaseName.textContent = currentName();
  els.showcaseFrame.srcdoc = currentExportHtml();
  els.showcase.hidden = false;
}

function closeShowcase() {
  els.showcase.hidden = true;
  els.showcaseFrame.srcdoc = '';
}

function labelEmptyCodeFences(markdown) {
  let inCode = false;
  return markdown.split('\n').map((line) => {
    if (!line.trim().startsWith('```')) return line;
    if (!inCode) {
      inCode = true;
      return line.trim() === '```' ? '```text' : line;
    }
    inCode = false;
    return line;
  }).join('\n');
}

function missingCodeLanguageCount(markdown) {
  let inCode = false;
  let missing = 0;
  markdown.split('\n').forEach((line) => {
    if (!line.trim().startsWith('```')) return;
    if (!inCode) {
      if (line.trim() === '```') missing += 1;
      inCode = true;
    } else {
      inCode = false;
    }
  });
  return missing;
}

function smartPolishDocument() {
  let markdown = els.input.value.replace(/\r\n/g, '\n');
  const notes = [];

  if (!/^#\s+.+/m.test(markdown)) {
    markdown = `# ${baseName().replace(/[-_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())}\n\n${markdown.trimStart()}`;
    notes.push('title');
  }

  markdown = markdown
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/([^\n])\n(#{1,6}\s)/g, '$1\n\n$2')
    .replace(/(#{1,6}\s[^\n]+)\n([^\n#\s])/g, '$1\n\n$2');
  markdown = labelEmptyCodeFences(markdown);

  let previousLevel = 0;
  markdown = markdown.split('\n').map((line) => {
    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (!match) return line;
    let level = match[1].length;
    if (previousLevel && level > previousLevel + 1) {
      level = previousLevel + 1;
      notes.push('heading levels');
    }
    previousLevel = level;
    return `${'#'.repeat(level)} ${match[2].trim()}`;
  }).join('\n');

  const beforeTables = markdown;
  markdown = polishMarkdown(markdown);
  if (markdown !== beforeTables) notes.push('spacing/tables');

  els.input.value = markdown;
  setHtmlOverride(false);
  render();
  toast(`Smart polish: ${notes.length ? notes.join(', ') : 'clean'}`);
}

function analyzeDocument() {
  const markdown = els.input.value;
  const headings = extractHeadings(markdown);
  const tableCount = (markdown.match(/\n\|.+\|\n\|[\s|:-]+\|/g) || []).length;
  const emptyTableCells = (markdown.match(/\|\s*(?=\|)/g) || []).length;
  const checklistOpen = (markdown.match(/- \[ \]/g) || []).length;
  const missingCodeLang = missingCodeLanguageCount(markdown);
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)];
  const suspiciousLinks = links.filter((match) => !/^(https?:\/\/|#|\.{0,2}\/|mailto:)/i.test(match[1])).length;
  const hasTitle = /^#\s+.+/m.test(markdown);
  const hasToc = /## Table of Contents/i.test(markdown);
  const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;

  const checks = [
    { ok: hasTitle, label: 'Title', detail: hasTitle ? 'Top-level title found.' : 'Add one # title near the top.' },
    { ok: hasToc || headings.length < 4, label: 'Navigation', detail: hasToc ? 'Table of contents found.' : headings.length < 4 ? 'Short document, TOC optional.' : 'Add a table of contents.' },
    { ok: !missingCodeLang, label: 'Code fences', detail: missingCodeLang ? `${missingCodeLang} code fence(s) need a language name.` : 'Code blocks are labeled.' },
    { ok: !emptyTableCells, label: 'Tables', detail: emptyTableCells ? `${emptyTableCells} empty table cell(s) found.` : `${tableCount} table(s), no empty cells detected.` },
    { ok: !suspiciousLinks, label: 'Links', detail: suspiciousLinks ? `${suspiciousLinks} link(s) look incomplete.` : `${links.length} link(s) look usable.` },
    { ok: checklistOpen < 8, label: 'Action items', detail: checklistOpen ? `${checklistOpen} open checklist item(s).` : 'No open checklist items.' }
  ];

  const score = Math.round((checks.filter((check) => check.ok).length / checks.length) * 100);
  return { score, checks, headings, tableCount, words };
}

function showDocumentHealth() {
  const health = analyzeDocument();
  els.healthBody.innerHTML = `
    <div class="health-score">
      <div class="score-number">${health.score}</div>
      <div class="score-bar"><span style="width:${health.score}%"></span></div>
      <div>${health.words} words, ${health.headings.length} headings, ${health.tableCount} tables</div>
    </div>
    <ul class="health-list">
      ${health.checks.map((check) => `<li><strong>${check.ok ? 'OK' : 'Needs work'} - ${escapeHtml(check.label)}</strong><span>${escapeHtml(check.detail)}</span></li>`).join('')}
    </ul>
  `;
  els.healthPanel.hidden = false;
}

function closeDocumentHealth() {
  els.healthPanel.hidden = true;
}

function openThemeGallery() {
  els.themeGallery.hidden = false;
}

function closeThemeGallery() {
  els.themeGallery.hidden = true;
}

function openTableTools() {
  if (els.tableStatus) els.tableStatus.textContent = 'Tip: click the left editor, place the cursor inside a table, then choose an action.';
  els.tableTools.hidden = false;
}

function closeTableTools() {
  els.tableTools.hidden = true;
}

function tableMessage(message) {
  if (els.tableStatus) els.tableStatus.textContent = message;
  toast(message);
}

function lineOffset(lines, index) {
  if (index <= 0) return 0;
  return lines.slice(0, index).join('\n').length + 1;
}

function looseBlockAtCursor() {
  const lines = els.input.value.split('\n');
  const currentLine = els.input.value.slice(0, els.input.selectionStart).split('\n').length - 1;
  if (!lines[currentLine] || !lines[currentLine].trim()) return null;

  let startLine = currentLine;
  let endLine = currentLine;
  while (startLine > 0 && lines[startLine - 1].trim() && !/^#{1,6}\s+/.test(lines[startLine - 1].trim())) startLine -= 1;
  while (endLine < lines.length - 1 && lines[endLine + 1].trim() && !/^#{1,6}\s+/.test(lines[endLine + 1].trim())) endLine += 1;

  const text = lines.slice(startLine, endLine + 1).join('\n').trim();
  if (text.split('\n').length < 2) return null;
  return {
    start: lineOffset(lines, startLine),
    end: lineOffset(lines, endLine) + lines[endLine].length,
    text
  };
}

function replaceSelectedMarkdown(text, range = null) {
  const start = range ? range.start : els.input.selectionStart;
  const end = range ? range.end : els.input.selectionEnd;
  els.input.value = `${els.input.value.slice(0, start)}${text}${els.input.value.slice(end)}`;
  els.input.selectionStart = start;
  els.input.selectionEnd = start + text.length;
  setHtmlOverride(false);
  render();
}

function splitLooseRow(line) {
  const value = line.trim();
  if (value.includes('|')) return splitTableRow(value);
  if (value.includes('\t')) return value.split('\t').map((cell) => cell.trim());
  if (value.includes(',')) return value.split(',').map((cell) => cell.trim());
  return value.split(/\s{2,}/).map((cell) => cell.trim());
}

function convertSelectionToTable() {
  const selectedRange = els.input.selectionStart !== els.input.selectionEnd
    ? { start: els.input.selectionStart, end: els.input.selectionEnd, text: els.input.value.slice(els.input.selectionStart, els.input.selectionEnd).trim() }
    : looseBlockAtCursor();
  if (!selectedRange || !selectedRange.text) {
    tableMessage('Select rows first, or place the cursor inside a multi-line CSV/tab/spaced block.');
    return;
  }
  const rows = selectedRange.text.split('\n').map(splitLooseRow).filter((row) => row.length > 1);
  if (rows.length < 2) {
    tableMessage('Need at least two rows with two or more columns.');
    return;
  }
  const width = Math.max(...rows.map((row) => row.length));
  const normalized = rows.map((row) => Array.from({ length: width }, (_, index) => row[index] || ''));
  const table = [
    `| ${normalized[0].join(' | ')} |`,
    `| ${Array.from({ length: width }, () => '---').join(' | ')} |`,
    ...normalized.slice(1).map((row) => `| ${row.join(' | ')} |`)
  ].join('\n');
  replaceSelectedMarkdown(table, selectedRange);
  tableMessage('Rows converted to a Markdown table.');
}

function findFirstTable(lines) {
  for (let index = 0; index < lines.length - 1; index += 1) {
    if (!isTableLine(lines[index]) || !isTableDivider(lines[index + 1])) continue;
    let end = index + 1;
    while (end < lines.length - 1 && isTableLine(lines[end + 1])) end += 1;
    return { lines, start: index, end, fallback: true };
  }
  return null;
}

function findTableAtCursor(useFallback = false) {
  const before = els.input.value.slice(0, els.input.selectionStart);
  const currentLine = before.split('\n').length - 1;
  const lines = els.input.value.split('\n');
  if (!isTableLine(lines[currentLine] || '')) return useFallback ? findFirstTable(lines) : null;
  let start = currentLine;
  let end = currentLine;
  while (start > 0 && isTableLine(lines[start - 1])) start -= 1;
  while (end < lines.length - 1 && isTableLine(lines[end + 1])) end += 1;
  return { lines, start, end };
}

function replaceTableRange(table, nextRows) {
  const next = [...table.lines];
  next.splice(table.start, table.end - table.start + 1, ...nextRows);
  els.input.value = next.join('\n');
  setHtmlOverride(false);
  render();
}

function sortCurrentTable() {
  const table = findTableAtCursor(true);
  if (!table || table.end - table.start < 2) {
    tableMessage('No Markdown table found. Create one first or convert selected rows.');
    return;
  }
  const rows = table.lines.slice(table.start, table.end + 1);
  const header = rows.slice(0, 2);
  const body = rows.slice(2).sort((a, b) => splitTableRow(a)[0].localeCompare(splitTableRow(b)[0]));
  replaceTableRange(table, [...header, ...body]);
  tableMessage(table.fallback ? 'Sorted the first table. Place the cursor inside another table to target it.' : 'Table sorted.');
}

function addTotalsRowToTable() {
  const table = findTableAtCursor(true);
  if (!table || table.end - table.start < 2) {
    tableMessage('No Markdown table found. Create one first or convert selected rows.');
    return;
  }
  const rows = table.lines.slice(table.start, table.end + 1);
  const body = rows.slice(2).map(splitTableRow);
  const width = splitTableRow(rows[0]).length;
  const totals = Array.from({ length: width }, (_, index) => {
    if (index === 0) return 'Total';
    const values = body.map((row) => Number(String(row[index] || '').replace(/[$,%]/g, ''))).filter((value) => Number.isFinite(value));
    return values.length ? String(values.reduce((sum, value) => sum + value, 0)) : '';
  });
  replaceTableRange(table, [...rows, `| ${totals.join(' | ')} |`]);
  tableMessage(table.fallback ? 'Added totals to the first table. Place the cursor inside another table to target it.' : 'Totals row added.');
}

function splitLongSlide(markdown) {
  const lines = markdown.split('\n');
  if (lines.length <= 26) return [markdown];

  const titleLine = /^#{1,2}\s+/.test(lines[0]?.trim() || '') ? lines[0] : '';
  const chunks = [];
  let current = titleLine ? [titleLine] : [];
  const start = titleLine ? 1 : 0;

  for (let index = start; index < lines.length; index += 1) {
    const line = lines[index];
    if (/^###\s+/.test(line) && current.filter((item) => item.trim()).length > 1) {
      chunks.push(current.join('\n').trim());
      current = titleLine ? [titleLine, line] : [line];
      continue;
    }
    current.push(line);
  }

  if (current.filter((item) => item.trim()).length) chunks.push(current.join('\n').trim());
  return chunks.length > 1 ? chunks : [markdown];
}

function slideFriendlyHtml(markdown) {
  return renderBlocks(markdown)
    .replace(/<table>/g, '<div class="slide-table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

function buildSlides() {
  const cleaned = removeExistingTableOfContents(els.input.value).trim();
  const lines = cleaned.replace(/\r\n/g, '\n').split('\n');
  const deck = [];
  let current = [];
  const pushCurrent = () => {
    const markdown = current.join('\n').trim();
    if (!markdown || /^##\s+Table of Contents\s*$/im.test(markdown)) return;
    splitLongSlide(markdown).forEach((slide) => deck.push(slide));
  };

  lines.forEach((line) => {
    if (/^##\s+/.test(line) && current.length) {
      pushCurrent();
      current = [line];
    } else {
      current.push(line);
    }
  });
  if (current.length) pushCurrent();
  return deck.map((slide) => slideFriendlyHtml(slide)).filter(Boolean);
}

function updateSlideCounter() {
  els.slidesCount.textContent = `${slideIndex + 1} / ${slides.length} - ${Math.round(slideZoom * 100)}%`;
}

function setSlideZoom(value) {
  slideZoom = Math.max(0.5, Math.min(1.3, value));
  els.slidesMode.style.setProperty('--slide-zoom', slideZoom.toFixed(2));
  updateSlideCounter();
}

function fitSlideToView() {
  setSlideZoom(1);
  window.requestAnimationFrame(() => {
    const card = els.slidesCanvas.querySelector('.slide-card');
    if (!card) return;
    const availableHeight = Math.max(260, els.slidesCanvas.clientHeight - 42);
    const availableWidth = Math.max(320, els.slidesCanvas.clientWidth - 42);
    const scale = Math.min(1, availableHeight / Math.max(card.scrollHeight, 1), availableWidth / Math.max(card.scrollWidth, 1));
    setSlideZoom(Math.max(0.5, Math.min(1.05, scale * 0.98)));
    els.slidesCanvas.scrollTop = 0;
    els.slidesCanvas.scrollLeft = 0;
  });
}

function zoomSlide(delta) {
  setSlideZoom(slideZoom + delta);
}

function showSlide(index) {
  if (!slides.length) return;
  slideIndex = Math.max(0, Math.min(index, slides.length - 1));
  els.slidesCanvas.innerHTML = `<section class="slide-card">${slides[slideIndex]}</section>`;
  fitSlideToView();
}

function openSlides() {
  slides = buildSlides();
  if (!slides.length) {
    toast('No slide content found');
    return;
  }
  els.slidesMode.hidden = false;
  showSlide(0);
}

function closeSlides() {
  els.slidesMode.hidden = true;
}

function nextSlide() {
  showSlide(slideIndex + 1);
}

function previousSlide() {
  showSlide(slideIndex - 1);
}

function interactiveHtml() {
  const headings = extractHeadings(els.input.value).filter((heading) => heading.level <= 3);
  const toc = headings.map((heading) => `<a href="#${heading.slug}" style="padding-left:${(heading.level - 1) * 12}px">${escapeHtml(heading.text)}</a>`).join('');
  const body = renderBlocks(els.input.value);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(baseName())} Interactive</title>
  <style>
${exportStyles()}
body{display:grid;grid-template-columns:260px 1fr;gap:0;padding:0}
aside{position:sticky;top:0;height:100vh;overflow:auto;background:#101814;color:#f1f6ef;padding:18px}
aside input{width:100%;height:34px;margin:0 0 14px;border:1px solid #405147;border-radius:6px;background:#151f1a;color:#fff;padding:0 8px}
aside a{display:block;color:#d7f3e8;text-decoration:none;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.08)}
main{margin:0;max-width:none;min-height:100vh;border:0;border-radius:0;box-shadow:none}
.top-actions{display:flex;gap:8px;margin-bottom:18px}.top-actions button{height:30px;border:1px solid var(--mf-rule);border-radius:6px;background:var(--mf-paper-bg);cursor:pointer}
body.dark{--mf-page-bg:#0f1411;--mf-paper-bg:#151b17;--mf-text:#edf8f1;--mf-heading:#8de0cb;--mf-accent:#2fbf9d;--mf-rule:#33443a;--mf-code-panel:#090e0b}
@media(max-width:800px){body{display:block}aside{position:relative;height:auto}main{padding:22px}}
  </style>
</head>
<body>
  <aside>
    <input id="docSearch" placeholder="Search document">
    ${toc}
  </aside>
  <main>
    <div class="top-actions"><button id="themeBtn">Theme</button><button onclick="window.print()">Print</button></div>
    <div id="content">${body}</div>
  </main>
${exportScripts()}
<script>
document.getElementById('themeBtn').addEventListener('click',function(){document.body.classList.toggle('dark')});
document.getElementById('docSearch').addEventListener('input',function(){var q=this.value.toLowerCase();document.querySelectorAll('main h1,main h2,main h3,main p,main li,main table,main pre').forEach(function(el){el.style.display=!q||el.innerText.toLowerCase().includes(q)?'':'none'})});
document.querySelectorAll('main h2').forEach(function(h){h.style.cursor='pointer';h.addEventListener('click',function(){var n=h.nextElementSibling;while(n&&!/^H2$/.test(n.tagName)){n.hidden=!n.hidden;n=n.nextElementSibling}})});
</script>
</body>
</html>`;
}

function exportInteractiveHtml() {
  download(`${baseName()}-interactive.html`, interactiveHtml(), 'text/html');
  toast('Interactive HTML exported');
}

async function localAiPolish() {
  const endpoint = window.prompt('OpenAI-compatible local AI endpoint', localStorage.getItem(AI_ENDPOINT_KEY) || DEFAULT_AI_ENDPOINT);
  if (!endpoint) return;
  const model = window.prompt('Model name', localStorage.getItem(AI_MODEL_KEY) || DEFAULT_AI_MODEL);
  if (!model) return;
  localStorage.setItem(AI_ENDPOINT_KEY, endpoint);
  localStorage.setItem(AI_MODEL_KEY, model);
  toast('Asking local AI...');
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'Improve this Markdown document. Keep facts, preserve Markdown tables and code fences, make it clearer and more executive-ready. Return only Markdown.' },
          { role: 'user', content: els.input.value }
        ],
        temperature: 0.2
      })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || data.choices?.[0]?.text;
    if (!content) throw new Error('No content returned');
    els.input.value = content.trim() + '\n';
    setHtmlOverride(false);
    render();
    toast('Local AI polish applied');
  } catch (error) {
    toast(`Local AI failed: ${error.message}`);
  }
}

function commands() {
  return [
    ['Auto Design', 'Style and format current document', autoDesignDocument],
    ['Smart Polish', 'Fix headings, tables, spacing, and code fences', smartPolishDocument],
    ['Build Report Pack', 'Create executive report structure', buildReportPack],
    ['Add Table of Contents', 'Generate clickable heading navigation', addTableOfContents],
    ['Showcase Mode', 'Open full-window preview', openShowcase],
    ['Make Slides', 'Turn sections into presentation slides', openSlides],
    ['Document Health', 'Score structure and quality', showDocumentHealth],
    ['Theme Gallery', 'Open large theme previews', openThemeGallery],
    ['Smart Tables', 'Convert, sort, and total tables', openTableTools],
    ['Interactive HTML', 'Export searchable collapsible HTML', exportInteractiveHtml],
    ['Local AI Polish', 'Rewrite through a local OpenAI-compatible endpoint', localAiPolish],
    ['Design View', 'Open visual styling mode', () => setView('design')],
    ['Source View', 'Open HTML source mode', () => setView('source')],
    ['Markdown Preview', 'Return to normal Markdown and preview mode', () => setView('preview')]
  ];
}

function renderCommandList(filter = '') {
  const query = filter.toLowerCase().trim();
  const filtered = commands().filter(([name, detail]) => `${name} ${detail}`.toLowerCase().includes(query));
  commandIndex = Math.min(commandIndex, Math.max(filtered.length - 1, 0));
  els.commandList.innerHTML = filtered.map(([name, detail], index) => `
    <button type="button" class="command-item ${index === commandIndex ? 'active' : ''}" data-command-index="${index}">
      <strong>${escapeHtml(name)}</strong><span>${escapeHtml(detail)}</span>
    </button>
  `).join('');
  els.commandList.querySelectorAll('[data-command-index]').forEach((button) => {
    button.addEventListener('click', () => runCommand(Number(button.dataset.commandIndex), filtered));
  });
}

function runCommand(index = commandIndex, list = null) {
  const filtered = list || commands().filter(([name, detail]) => `${name} ${detail}`.toLowerCase().includes(els.commandInput.value.toLowerCase().trim()));
  const command = filtered[index];
  if (!command) return;
  closeCommandPalette();
  command[2]();
}

function openCommandPalette() {
  commandIndex = 0;
  els.commandPalette.hidden = false;
  els.commandInput.value = '';
  renderCommandList();
  window.setTimeout(() => els.commandInput.focus(), 0);
}

function closeCommandPalette() {
  els.commandPalette.hidden = true;
}

async function importFile(file) {
  const text = await file.text();
  setName(file.name);
  if (fileKind(file.name) === 'html') {
    els.source.value = text;
    setHtmlOverride(true);
    updateHtmlHighlight();
    updateHtmlFrame(els.source.value);
    setView('design');
    toast('Imported HTML');
    return;
  }
  els.input.value = text;
  setHtmlOverride(false);
  render();
  toast('Imported');
}

function currentExportHtml() {
  return htmlOverride ? els.source.value : fullHtml(els.input.value);
}

function updateHtmlFrame(html) {
  els.htmlFrame.srcdoc = html;
  els.sideHtmlFrame.srcdoc = html;
  window.setTimeout(bindFrameInspector, 0);
}

function restorePickedFrameElement() {
  if (!pickedFrameElement) return;
  try {
    pickedFrameElement.style.outline = pickedFrameOutline;
    pickedFrameElement.style.outlineOffset = pickedFrameOutlineOffset;
  } catch {
    // The iframe may have reloaded since the previous pick.
  }
  pickedFrameElement = null;
}

function markFrameElement(element) {
  restorePickedFrameElement();
  pickedFrameElement = element;
  pickedFrameOutline = element.style.outline;
  pickedFrameOutlineOffset = element.style.outlineOffset;
  element.style.outline = '3px solid #f78c6c';
  element.style.outlineOffset = '3px';
}

function targetFromFrameElement(element) {
  const doc = els.htmlFrame.contentDocument;
  if (!doc) return { key: 'accent', element };

  const rules = [
    ['h1', 'accent'],
    ['h2, hr', 'rule'],
    ['h3, h4, a', 'heading'],
    ['blockquote', 'quoteBg'],
    ['th', 'tableHead'],
    ['tr:nth-child(even), tr:nth-child(even) td', 'tableStripe'],
    ['pre', 'codePanel'],
    ['code', 'codeBg'],
    ['main, article, section', 'paperBg'],
    ['body', 'pageBg']
  ];

  for (const [selector, key] of rules) {
    const match = element.closest(selector);
    if (match) return { key, element: match };
  }

  return { key: 'text', element: doc.body || element };
}

function bindFrameInspector() {
  if (activeView !== 'design') return;
  let doc;
  try {
    doc = els.htmlFrame.contentDocument;
  } catch {
    return;
  }
  if (!doc || doc.__mdmintInspectorBound) return;
  doc.__mdmintInspectorBound = true;
  restorePickedFrameElement();
  doc.addEventListener('click', (event) => {
    if (activeView !== 'design') return;
    const picked = targetFromFrameElement(event.target);
    event.preventDefault();
    event.stopPropagation();
    els.styleTarget.value = picked.key;
    updateStyleColorFromSource();
    markFrameElement(picked.element);
    setView('design');
  }, true);
}

function setHtmlOverride(enabled) {
  htmlOverride = enabled;
  localStorage.setItem(HTML_OVERRIDE_KEY, enabled ? 'true' : 'false');
  if (enabled) {
    localStorage.setItem(HTML_KEY, els.source.value);
  } else {
    localStorage.removeItem(HTML_KEY);
  }
}

function setView(view) {
  activeView = view;
  document.querySelectorAll('[data-view]').forEach((item) => {
    item.classList.toggle('active', item.dataset.view === view);
  });

  const designView = view === 'design';
  const sourceView = view === 'source';
  const showHtmlStudio = designView || sourceView || htmlOverride;
  els.workspace.classList.toggle('html-edit-mode', sourceView);
  els.htmlEditPreview.hidden = !sourceView;
  els.editorTitle.textContent = sourceView ? 'HTML Preview' : 'Markdown';
  els.preview.hidden = showHtmlStudio;
  els.htmlStudio.hidden = !showHtmlStudio;
  els.source.hidden = !sourceView;
  els.htmlStudio.classList.toggle('preview-only', view === 'preview' && htmlOverride);
  els.htmlStudio.classList.toggle('design-mode', designView);
  els.htmlStudio.classList.toggle('source-mode', sourceView);
  els.previewTitle.textContent = sourceView ? 'Source Studio' : designView ? 'Design Studio' : htmlOverride ? 'HTML Preview' : 'Preview';
  if (designView) bindFrameInspector();
}

function syncHtmlFromMarkdown() {
  els.source.value = fullHtml(els.input.value);
  setHtmlOverride(false);
  updateHtmlFrame(els.source.value);
  render();
  toast('HTML reset from Markdown');
}

function render() {
  const markdown = els.input.value;
  const html = renderBlocks(markdown);
  const exportedHtml = fullHtml(markdown);
  els.preview.innerHTML = html;
  if (!htmlOverride) {
    els.source.value = exportedHtml;
  }
  updateHtmlHighlight();
  updateHtmlFrame(currentExportHtml());
  setView(activeView);
  updateStyleColorFromSource();
  localStorage.setItem(STORAGE_KEY, markdown);

  const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const lines = markdown ? markdown.split('\n').length : 0;
  els.wordCount.textContent = `${words} words`;
  els.lineCount.textContent = `${lines} lines`;
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => els.toast.classList.remove('show'), 1700);
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function alignTables(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    if (isTableLine(lines[i]) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      const table = [lines[i], lines[i + 1]];
      i += 2;
      while (i < lines.length && isTableLine(lines[i])) {
        table.push(lines[i]);
        i += 1;
      }

      const rows = table.filter((line) => !isTableDivider(line)).map(splitTableRow);
      const widths = rows.reduce((acc, row) => {
        row.forEach((cell, index) => {
          acc[index] = Math.max(acc[index] || 3, cell.length);
        });
        return acc;
      }, []);

      rows.forEach((row, index) => {
        out.push(`| ${row.map((cell, cellIndex) => cell.padEnd(widths[cellIndex], ' ')).join(' | ')} |`);
        if (index === 0) out.push(`| ${widths.map((width) => '-'.repeat(width)).join(' | ')} |`);
      });
      continue;
    }

    out.push(lines[i]);
    i += 1;
  }

  return out.join('\n');
}

function polishMarkdown(markdown) {
  return alignTables(markdown)
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/([^\n])\n(#{1,6}\s)/g, '$1\n\n$2')
    .trimEnd() + '\n';
}

async function copyText(value, label) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
  } else {
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.left = '-9999px';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
  }
  toast(`${label} copied`);
}

function applyTheme(theme) {
  const mode = THEMES.includes(theme) ? theme : 'system';
  if (mode === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = mode;
  }

  localStorage.setItem(THEME_KEY, mode);
  els.themeToggle.textContent = mode[0].toUpperCase() + mode.slice(1);
  els.themeToggle.title = `Theme: ${els.themeToggle.textContent}`;
}

function closeMenus() {
  document.querySelectorAll('.menu[open]').forEach((menu) => menu.removeAttribute('open'));
}

function saveFile(filename) {
  const normalized = normalizeFilename(filename, 'md');
  const kind = fileKind(normalized);
  download(normalized, contentForKind(kind), typeForKind(kind));
  setName(normalized);
  render();
  toast(`Saved ${normalized}`);
}

function saveCurrentDocument() {
  const normalized = normalizeFilename(currentName(), 'md');
  if (htmlOverride && fileKind(normalized) !== 'html') {
    const filename = promptForName('Save edited HTML as', suggestedName('html'), 'html', true);
    if (!filename) return;
    saveFile(filename);
    return;
  }
  if (/^untitled\.md$/i.test(normalized)) {
    const filename = promptForName('Save document as', 'notes.md', 'md');
    if (!filename) return;
    saveFile(filename);
    return;
  }
  saveFile(normalized);
}

function saveAs(kind) {
  const extension = kind === 'html' ? 'html' : kind === 'txt' ? 'txt' : 'md';
  const filename = promptForName(`Save ${extension.toUpperCase()} as`, suggestedName(kind), extension, true);
  if (!filename) return;
  saveFile(filename);
}

function printCurrentHtml() {
  const frame = document.createElement('iframe');
  frame.style.position = 'fixed';
  frame.style.right = '0';
  frame.style.bottom = '0';
  frame.style.width = '0';
  frame.style.height = '0';
  frame.style.border = '0';
  frame.addEventListener('load', () => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    window.setTimeout(() => frame.remove(), 1000);
  });
  frame.srcdoc = currentExportHtml();
  document.body.append(frame);
}

function printExecutiveReport() {
  applyStylePreset('executive');
  window.setTimeout(printCurrentHtml, 120);
}

document.getElementById('newDoc').addEventListener('click', () => {
  const filename = promptForName('New document name', 'notes.md', 'md');
  if (!filename) return;
  els.input.value = '';
  setName(filename);
  setHtmlOverride(false);
  render();
  els.input.focus();
  toast(`New ${filename}`);
});

document.getElementById('saveCurrent').addEventListener('click', saveCurrentDocument);
document.getElementById('openFile').addEventListener('click', () => els.fileInput.click());

els.fileInput.addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  await importFile(file);
  event.target.value = '';
});

document.getElementById('formatTables').addEventListener('click', () => {
  els.input.value = alignTables(els.input.value);
  render();
  toast('Tables aligned');
});

document.getElementById('beautifyDoc').addEventListener('click', () => {
  els.input.value = polishMarkdown(els.input.value);
  render();
  toast('Document polished');
});

document.getElementById('copyMarkdown').addEventListener('click', () => copyText(els.input.value, 'Markdown'));
document.getElementById('copyHtml').addEventListener('click', () => copyText(currentExportHtml(), 'HTML'));

document.getElementById('saveHtml').addEventListener('click', () => saveAs('html'));
document.getElementById('saveMarkdown').addEventListener('click', () => saveAs('md'));
document.getElementById('saveText').addEventListener('click', () => saveAs('txt'));
document.getElementById('printDoc').addEventListener('click', printCurrentHtml);
document.getElementById('printExecutive').addEventListener('click', printExecutiveReport);
document.getElementById('autoDesign').addEventListener('click', autoDesignDocument);
document.getElementById('smartPolish').addEventListener('click', smartPolishDocument);
document.getElementById('reportPack').addEventListener('click', buildReportPack);
document.getElementById('addToc').addEventListener('click', addTableOfContents);
document.getElementById('showcaseMode').addEventListener('click', openShowcase);
document.getElementById('makeSlides').addEventListener('click', openSlides);
document.getElementById('documentHealth').addEventListener('click', showDocumentHealth);
document.getElementById('themeGalleryOpen').addEventListener('click', openThemeGallery);
document.getElementById('smartTables').addEventListener('click', openTableTools);
document.getElementById('exportInteractive').addEventListener('click', exportInteractiveHtml);
document.getElementById('openCommandPalette').addEventListener('click', openCommandPalette);
document.getElementById('localAiPolish').addEventListener('click', localAiPolish);
document.getElementById('closeShowcase').addEventListener('click', closeShowcase);
document.getElementById('showcasePrint').addEventListener('click', printCurrentHtml);
document.getElementById('closeHealth').addEventListener('click', closeDocumentHealth);
document.getElementById('closeThemeGallery').addEventListener('click', closeThemeGallery);
document.getElementById('closeTableTools').addEventListener('click', closeTableTools);
document.getElementById('convertTable').addEventListener('click', convertSelectionToTable);
document.getElementById('sortTable').addEventListener('click', sortCurrentTable);
document.getElementById('totalsTable').addEventListener('click', addTotalsRowToTable);
document.getElementById('closeSlides').addEventListener('click', closeSlides);
document.getElementById('prevSlide').addEventListener('click', previousSlide);
document.getElementById('nextSlide').addEventListener('click', nextSlide);
els.zoomOutSlide.addEventListener('click', () => zoomSlide(-0.1));
els.fitSlide.addEventListener('click', fitSlideToView);
els.zoomInSlide.addEventListener('click', () => zoomSlide(0.1));
document.getElementById('syncHtml').addEventListener('click', syncHtmlFromMarkdown);
document.getElementById('formatHtml').addEventListener('click', formatHtmlSource);
document.getElementById('formatHtmlQuick').addEventListener('click', formatHtmlSource);

document.querySelectorAll('[data-snippet]').forEach((button) => {
  button.addEventListener('click', () => insertSnippet(button.dataset.snippet));
});

els.styleTarget.addEventListener('change', updateStyleColorFromSource);
els.styleColor.addEventListener('input', (event) => applyStyleVariable(event.target.value));
els.stylePreset.addEventListener('change', (event) => applyStylePreset(event.target.value));

document.querySelectorAll('[data-preset-card]').forEach((card) => {
  card.addEventListener('click', () => {
    applyStylePreset(card.dataset.presetCard);
    if (card.closest('#themeGallery')) closeThemeGallery();
  });
});

document.querySelectorAll('[data-swatch]').forEach((swatch) => {
  swatch.addEventListener('click', () => {
    els.styleColor.value = swatch.dataset.swatch;
    applyStyleVariable(swatch.dataset.swatch);
  });
});

els.themeToggle.addEventListener('click', () => {
  const active = localStorage.getItem(THEME_KEY) || 'system';
  const next = THEMES[(THEMES.indexOf(active) + 1) % THEMES.length] || 'system';
  applyTheme(next);
  toast(`Theme: ${els.themeToggle.textContent}`);
});

els.preview.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) {
    const id = decodeURIComponent(anchor.getAttribute('href').slice(1));
    const selector = window.CSS?.escape ? `#${CSS.escape(id)}` : `[id="${id.replace(/"/g, '\\"')}"]`;
    const target = els.preview.querySelector(selector);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  const copyButton = event.target.closest('.code-copy');
  if (!copyButton) return;
  const code = copyButton.parentElement.querySelector('code');
  if (!code) return;
  copyText(code.innerText, 'Code');
  copyButton.textContent = 'Copied';
  window.setTimeout(() => {
    copyButton.textContent = 'Copy';
  }, 1200);
});

els.docName.addEventListener('blur', () => {
  const normalized = normalizeFilename(currentName(), 'md');
  setName(normalized);
  render();
});

els.docName.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    els.docName.blur();
  }
});

document.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', () => window.requestAnimationFrame(closeMenus));
});

document.querySelectorAll('.menu').forEach((menu) => {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    document.querySelectorAll('.menu[open]').forEach((otherMenu) => {
      if (otherMenu !== menu) otherMenu.removeAttribute('open');
    });
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.menu')) closeMenus();
});

els.commandInput.addEventListener('input', () => {
  commandIndex = 0;
  renderCommandList(els.commandInput.value);
});

els.commandInput.addEventListener('keydown', (event) => {
  const count = els.commandList.querySelectorAll('.command-item').length;
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    commandIndex = Math.min(commandIndex + 1, Math.max(count - 1, 0));
    renderCommandList(els.commandInput.value);
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    commandIndex = Math.max(commandIndex - 1, 0);
    renderCommandList(els.commandInput.value);
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    runCommand();
  }
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openCommandPalette();
    return;
  }
  if (!els.slidesMode.hidden && event.key === 'ArrowRight') nextSlide();
  if (!els.slidesMode.hidden && event.key === 'ArrowLeft') previousSlide();
  if (!els.slidesMode.hidden && (event.key === '+' || event.key === '=')) {
    event.preventDefault();
    zoomSlide(0.1);
  }
  if (!els.slidesMode.hidden && event.key === '-') {
    event.preventDefault();
    zoomSlide(-0.1);
  }
  if (!els.slidesMode.hidden && event.key === '0') {
    event.preventDefault();
    fitSlideToView();
  }
  if (event.key === 'Escape') {
    closeMenus();
    closeShowcase();
    closeSlides();
    closeDocumentHealth();
    closeThemeGallery();
    closeTableTools();
    closeCommandPalette();
  }
});

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});

els.input.addEventListener('input', render);
els.input.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const start = els.input.selectionStart;
    const end = els.input.selectionEnd;
    els.input.value = `${els.input.value.slice(0, start)}  ${els.input.value.slice(end)}`;
    els.input.selectionStart = els.input.selectionEnd = start + 2;
    render();
  }
});

els.source.addEventListener('input', () => {
  setHtmlOverride(true);
  updateHtmlHighlight();
  updateHtmlFrame(els.source.value);
  updateStyleColorFromSource();
  setView(activeView);
});

els.source.addEventListener('scroll', syncHtmlHighlightScroll);
els.htmlFrame.addEventListener('load', bindFrameInspector);

els.source.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const start = els.source.selectionStart;
    const end = els.source.selectionEnd;
    els.source.value = `${els.source.value.slice(0, start)}  ${els.source.value.slice(end)}`;
    els.source.selectionStart = els.source.selectionEnd = start + 2;
    setHtmlOverride(true);
    updateHtmlHighlight();
    updateHtmlFrame(els.source.value);
    syncHtmlHighlightScroll();
  }
});

window.addEventListener('dragover', (event) => event.preventDefault());
window.addEventListener('drop', async (event) => {
  event.preventDefault();
  const file = event.dataTransfer.files[0];
  if (!file) return;
  await importFile(file);
});

els.input.value = localStorage.getItem(STORAGE_KEY) || starterMarkdown;
setName(localStorage.getItem(NAME_KEY) || 'notes.md');
applyTheme(localStorage.getItem(THEME_KEY) || 'system');
const savedHtml = localStorage.getItem(HTML_KEY);
htmlOverride = localStorage.getItem(HTML_OVERRIDE_KEY) === 'true' && Boolean(savedHtml);
if (htmlOverride) {
  els.source.value = savedHtml;
}
render();

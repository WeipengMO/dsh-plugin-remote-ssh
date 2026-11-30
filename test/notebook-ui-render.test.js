import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ui = fs.readFileSync(path.join(root, 'src/notebook-ui.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src/client.css'), 'utf8');

function setup() {
  let sanitizedMarkup = '';
  const h = (type, props, ...children) => ({ type, props: props || {}, children });
  class TableOnlyParser {
    parseFromString(markup) {
      sanitizedMarkup = markup;
      const first = markup.match(/<table>([\s\S]*?)<\/table>/);
      if (!first) return { querySelector: () => null };
      const rows = Array.from(first[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g), match => ({
        children: Array.from(match[1].matchAll(/<(th|td)>([\s\S]*?)<\/\1>/gi), cell => ({
          tagName: cell[1].toUpperCase(), textContent: cell[2],
        })),
      }));
      return { querySelector: () => ({ querySelectorAll: () => rows }) };
    }
  }
  const context = { h, React: { Fragment: 'fragment' }, DOMParser: TableOnlyParser,
    TextDecoder, console };
  vm.runInNewContext(ui + '\n globalThis.__viewer = { notebookOutputs, notebookCode, notebookPlainTable, notebookMarkdown, NotebookDocument, NotebookFileBody };',
    context, { filename: 'src/notebook-ui.js' });
  return { viewer: context.__viewer, markup: () => sanitizedMarkup };
}
function nodes(root) {
  if (!root) return [];
  if (Array.isArray(root)) return root.flatMap(nodes);
  if (typeof root !== 'object') return [];
  return [root, ...nodes(root.children)];
}
function textOf(root) {
  if (typeof root === 'string') return root;
  if (Array.isArray(root)) return root.map(textOf).join('');
  if (!root || typeof root !== 'object') return '';
  return textOf(root.children);
}

test('Notebook preview grows with workspace scrolling rather than 68vh nested viewport', () => {
  assert.match(css, /\.rss-nb-document\s*\{[^}]*max-height:none/);
  assert.match(css, /\.rss-nb-page\s*\{[^}]*max-width:1220px/);
  assert.doesNotMatch(css, /max-height:min\(68vh/);
  assert.match(css, /@media \(max-width:680px\)/);
});

test('pandas text/plain tables become accessible table rows', () => {
  const { viewer } = setup();
  const table = viewer.notebookPlainTable(
    '   n_sen_high_cells  n_patients  evaluated_modules\n0             22510          40                 30\n', 0);
  assert.equal(table.type, 'div');
  const tags = nodes(table);
  assert.equal(tags.filter(n => n.type === 'table').length, 1);
  assert.equal(tags.filter(n => n.type === 'tr').length, 2);
  assert.match(textOf(table), /n_sen_high_cells/);
  assert.match(textOf(table), /22510/);
  assert.equal(viewer.notebookPlainTable('hello\nworld', 0), null);
});

test('HTML table display wins over plain text and strips scripts, URLs, event handlers and styles', () => {
  const { viewer, markup } = setup();
  const output = viewer.notebookOutputs([{ output_type: 'execute_result', data: {
    'text/html': '<style>body{color:red}</style><img src="https://example.invalid/pixel">' +
      '<script>alert(1)</script><table class="dataframe" onclick="attack()">' +
      '<tr><th>name</th><th>score</th></tr><tr><td>sample</td><td>7</td></tr></table>',
    'text/plain': 'ignored fallback',
  } }]);
  assert.equal(output.length, 1);
  assert.equal(nodes(output).filter(n => n.type === 'table').length, 1);
  assert.match(textOf(output), /sample/);
  assert.doesNotMatch(textOf(output), /ignored fallback/);
  assert.doesNotMatch(markup(), /<script|<img|<style|onclick|src=/i);
});

test('code cells have per-line number gutters, Python tokens and safe text values', () => {
  const { viewer } = setup();
  const block = viewer.notebookCode("from pathlib import Path\nprint('<script>') # note\n", 'python');
  const items = nodes(block);
  assert.equal(items.filter(n => n.props.className === 'rss-nb-code-line').length, 3);
  assert.deepEqual(items.filter(n => n.props.className === 'rss-nb-line-number').map(textOf), ['1','2','3']);
  const classes = items.map(n => n.props.className);
  assert.ok(classes.includes('rss-nb-token-keyword'));
  assert.ok(classes.includes('rss-nb-token-string'));
  assert.ok(classes.includes('rss-nb-token-comment'));
  assert.match(textOf(block), /<script>/);
  assert.doesNotMatch(ui, /dangerouslySetInnerHTML|eval\s*\(|new Function\s*\(/);
});

test('Notebook document preserves execution labels, read-only state and markdown', () => {
  const { viewer } = setup();
  const tree = viewer.NotebookDocument({ filename: 'demo.ipynb', notebook: {
    nbformat: 4, metadata: { language_info: { name: 'python' } },
    cells: [
      { cell_type: 'markdown', source: ['# Title'] },
      { cell_type: 'code', source: ['x = 1'], execution_count: 8, outputs: [] },
    ],
  } });
  assert.match(textOf(tree), /demo.ipynb/);
  assert.match(textOf(tree), /只读/);
  assert.match(textOf(tree), /In \[8\]:/);
  assert.ok(nodes(tree).some(n => /\brss-nb-h1\b/.test(n.props.className || '')));
});


test('execution counter sits above the full-width source; gutter stays compact on small screens', () => {
  const { viewer } = setup();
  const tree = viewer.NotebookDocument({ filename: 'n.ipynb', notebook: {
    metadata: { language_info: { name: 'python' } },
    cells: [
      { cell_type: 'code', source: ['print(1)'], execution_count: 1, outputs: [] },
      { cell_type: 'raw', source: ['raw note'] },
    ],
  } });
  const stacks = nodes(tree).filter(n => n.props.className === 'rss-nb-cell-stack');
  assert.equal(stacks.length, 2);
  assert.deepEqual(stacks.map(s => s.children[0].props.className), ['rss-nb-cell-label', 'rss-nb-cell-label']);
  assert.equal(textOf(stacks[0].children[0]), 'In [1]:');
  assert.equal(textOf(stacks[1].children[0]), 'Raw');
  assert.equal(stacks[0].children[1].props.className, 'rss-nb-cell-main');
  assert.equal(nodes(stacks[0].children[1]).filter(n => n.props.className === 'rss-nb-line-number').length, 1);
  assert.match(css, /\.rss-nb-cell-stack\s*\{[^}]*flex-direction:column/);
  assert.match(css, /\.rss-nb-cell-label\s*\{[^}]*text-align:left/);
  assert.match(css, /\.rss-nb-line-number\s*\{[^}]*min-width:max\(32px,5ch\)/);
  assert.doesNotMatch(css, /rss-nb-cell-grid|grid-template-columns:65px/);
});

test('Notebook typography follows resolved host font roles and scales, with legacy fallbacks', () => {
  const preview = css.slice(css.indexOf('/* These rules are scoped'));
  const rule = selector => {
    const start = preview.indexOf(selector + ' {');
    assert.notEqual(start, -1, selector);
    return preview.slice(start, preview.indexOf('}', start));
  };
  const theme = rule('.rss-nb-document,.rss-nb-status');
  for (const token of ['--dsw-font-family', '--ds-font-family-code', '--dsh-content-font-size',
    '--dsh-code-font-size', '--dsh-content-font-size-secondary']) {
    assert.ok(theme.includes('var(' + token + ','), token);
  }
  for (const [selector, token] of [
    ['.rss-nb-markdown', '--dsw-font-markdown-base'],
    ['.rss-nb-h1', '--dsw-font-markdown-h1'],
    ['.rss-nb-h2', '--dsw-font-markdown-h2'],
    ['.rss-nb-h3', '--dsw-font-markdown-h3'],
    ['.rss-nb-h4,.rss-nb-h5,.rss-nb-h6', '--dsw-font-markdown-h4'],
    ['.rss-nb-markdown code', '--dsw-font-markdown-code'],
    ['.rss-nb-md-code', '--dsw-font-markdown-code-block'],
    ['.rss-nb-code-lines', '--dsw-font-markdown-code-block'],
    ['.rss-nb-cell-label', '--dsw-font-markdown-code-block-small'],
    ['.rss-nb-output,.rss-nb-stream,.rss-nb-error', '--dsw-font-markdown-code-block'],
    ['.rss-nb-dataframe', '--dsw-font-markdown-table'],
    ['.rss-nb-dataframe th', '--dsw-font-markdown-table-head'],
  ]) assert.ok(rule(selector).includes('var(' + token + ','), selector);
  assert.match(rule('.rss-nb-document-title'), /font-family:var\(--nb-font-text\)/);
  assert.match(rule('.rss-nb-markdown p'), /line-height:inherit/);
  const mobile = preview.slice(preview.indexOf('@media (max-width:680px)'));
  assert.doesNotMatch(mobile, /font(?:-size|-family)?:/);
  assert.doesNotMatch(preview, /font:\s*\d+px|font-size:\s*\d+px|font-family:\s*ui-monospace/);
});

test('Notebook palette follows host semantics and light/dark syntax tokens', () => {
  const preview = css.slice(css.indexOf('/* These rules are scoped'));
  for (const token of ['--dsw-alias-border-l2', '--dsw-alias-markdown-code-block',
    '--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-state-business-primary',
    '--dsw-alias-state-error-primary', '--dsw-focus-ring-color',
    '--shiki-token-keyword', '--shiki-token-string', '--shiki-token-comment',
    '--shiki-token-constant', '--shiki-token-function']) {
    assert.ok(preview.includes('var(' + token + ','), token);
  }
  assert.match(preview, /body\[data-ds-dark-theme\] :is\(\.rss-nb-document,\.rss-nb-status\)/);
  for (const [kind, variable] of [['keyword','keyword'], ['string','string'], ['comment','comment'], ['number','number']]) {
    assert.ok(preview.includes('.rss-nb-token-' + kind + ' {color:var(--nb-' + variable + ')'));
  }
  assert.match(preview, /\.rss-nb-token-function,\.rss-nb-token-builtin \{color:var\(--nb-function\)/);
  assert.match(preview, /\.rss-nb-error \{color:var\(--nb-error\)/);
  assert.match(preview, /\.rss-nb-alert \{color:var\(--nb-error\)/);
});

test('unfinished Markdown fences and standalone loading/error states are themed', () => {
  const { viewer } = setup();
  const fence = String.fromCharCode(96, 96, 96);
  for (const source of [fence + '\nprint(1)\n' + fence, fence + '\nprint(1)']) {
    assert.ok(nodes(viewer.notebookMarkdown(source)).some(n => n.type === 'pre' && n.props.className === 'rss-nb-md-code'));
  }
  const loading = viewer.NotebookFileBody({});
  const invalid = viewer.NotebookFileBody({content:{kind:'bytes',data:new TextEncoder().encode('{}')}});
  const oversized = viewer.NotebookFileBody({content:{kind:'bytes',data:{byteLength:12*1024*1024+1}}});
  for (const state of [loading, invalid, oversized]) {
    assert.match(state.props.className, /\brss-nb-status\b/);
  }
});

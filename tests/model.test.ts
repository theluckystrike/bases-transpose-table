import { describe, expect, it } from 'vitest';
import { applyEdit, normalizeSets, toMarkdown } from '../src/model';

describe('Markdown line breaks', () => {
	it('keeps CR, LF and CRLF inside one table cell', () => {
		const markdown = toMarkdown({ names: ['A'], rows: [{ label: 'Text', values: ['one\rtwo\nthree\r\nfour'] }] });
		expect(markdown).toBe('| Property | A |\n| --- | --- |\n| Text | one<br>two<br>three<br>four |\n');
	});
});


describe('saved set names', () => {
	it('drops duplicate names after truncating hand-edited config values', () => {
		const name = 'A'.repeat(80);
		expect(normalizeSets([{ name: name + 'one', paths: ['A.md'] }, { name: name + 'two', paths: ['B.md'] }])).toEqual([{ name, paths: ['A.md'] }]);
	});
});

describe('Markdown export marks', () => {
	it('escapes tag, math, comment and highlight marks so the export keeps plain value text', () => {
		const markdown = toMarkdown({ names: ['A'], rows: [{ label: 'Note', values: ['#urgent $5/$8 %%hidden%% ==mark=='] }] });
		expect(markdown).toBe('| Property | A |\n| --- | --- |\n| Note | \\#urgent \\$5/\\$8 \\%\\%hidden\\%\\% \\=\\=mark\\=\\= |\n');
	});
	it('pads sparse rows to match the header column count', () => {
		const markdown = toMarkdown({ names: ['A', 'B'], rows: [{ label: 'Cost', values: ['5'] }] });
		expect(markdown).toBe('| Property | A | B |\n| --- | --- | --- |\n| Cost | 5 |  |\n');
	});
});

describe('defensive model guards', () => {
	it('rejects prototype and empty keys in applyEdit', () => {
		const fm: Record<string, unknown> = { cost: 5 };
		expect(() => applyEdit(fm, '', 5, 6)).toThrow('read only');
		expect(() => applyEdit(fm, '__proto__', 5, 6)).toThrow('read only');
		expect(() => applyEdit(fm, 'constructor', 5, 6)).toThrow('read only');
		expect(() => applyEdit(null as never, 'cost', 5, 6)).toThrow('read only');
	});
	it('drops blank and whitespace-only paths when normalizing saved sets', () => {
		expect(normalizeSets([{ name: 'Review', paths: ['A.md', '', '   ', 'B.md'] }])).toEqual([{ name: 'Review', paths: ['A.md', 'B.md'] }]);
	});
});

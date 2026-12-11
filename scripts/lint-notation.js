// Checks the chapters for the notational slips this book forbids and for
// markup that the pipeline mishandles. Exits non-zero on any finding.
//
// - A density named by its argument: `p(x|y)`, `p(y \mid x)` with a bare `p`.
//   A conditional density is `p_{\bfx \mid \bfy}(x \mid y)`.
// - A density subscripted by a point rather than by a quantity: `p_x(x)`,
//   `p_{x}`; the subscript names the uncertain quantity, `p_{\bfx}`.
// - `*` in math (Prettier reads it as emphasis); write `\ast`.
// - Display math on the same line as its `$$`, or written with `\[ ... \]`.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'content');
const files = [];
(function walk(dir) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full);
		else if (/\.(md|svx)$/.test(entry.name)) files.push(full);
	}
})(root);

const rules = [
	{
		name: 'density named by its argument',
		test: (math) => /(?<![\\\w])p\s*\(\s*[^()]*?(\||\\mid|\\given)/.exec(math),
	},
	{
		name: 'density subscripted by a point, not a quantity',
		test: (math) => /(?<![\\\w])[pq]_\{?\s*[a-z]\s*\}?\s*\(/.exec(math),
	},
	{ name: '`*` in math; use \\ast', test: (math) => /(?<!\\)\*/.exec(math) },
];

let findings = 0;
const report = (file, line, message, text) => {
	findings += 1;
	console.log(`${path.relative(process.cwd(), file)}:${line}: ${message}\n    ${text.trim().slice(0, 160)}`);
};

for (const file of files) {
	const source = fs.readFileSync(file, 'utf8');
	const lines = source.split('\n');
	let inDisplay = false;
	let inFence = false;
	let inScript = false;
	let ignoreNext = false;
	lines.forEach((text, index) => {
		const line = index + 1;
		// `<!-- notation: deliberate -->` on its own line exempts the next line,
		// for text that quotes a forbidden convention in order to forbid it.
		if (/<!--\s*notation:\s*deliberate\s*-->/.test(text)) {
			ignoreNext = true;
			return;
		}
		if (ignoreNext && text.trim()) {
			ignoreNext = false;
			return;
		}
		if (/^\s*```/.test(text)) inFence = !inFence;
		if (inFence) return;
		if (/^\s*<script[\s>]/.test(text)) inScript = true;
		if (inScript) {
			if (/<\/script>/.test(text)) inScript = false;
			return;
		}
		if (/\\\[/.test(text) && !inDisplay && !/\$/.test(text)) {
			report(file, line, 'display math written with \\[ ... \\]', text);
		}
		const trimmed = text.trim();
		if (trimmed.startsWith('$$')) {
			if (trimmed != '$$') report(file, line, 'display math on the same line as `$$`', text);
			inDisplay = !inDisplay;
			return;
		}
		if (/\$\$/.test(text)) report(file, line, '`$$` not alone on its line', text);
		const segments = inDisplay ? [text] : [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
		for (const math of segments) {
			for (const rule of rules) {
				if (rule.test(math)) report(file, line, rule.name, math);
			}
		}
	});
}

if (findings) {
	console.log(`\n${findings} finding(s).`);
	process.exit(1);
}
console.log(`notation: ${files.length} files, no findings`);

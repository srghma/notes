import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import catalog from '../src/lib/data/logic-catalog';
import { isStrengthRelation } from '../src/lib/data/types';

const OUTPUT_PATH = join(import.meta.dirname, '../relations-table.md');

function main(): void {
	const rows = catalog.relations.map((rel) => {
		const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
		const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
		const kindLabel = isStrengthRelation(rel) && rel.strict ? 'weaker-than (strict)' : rel.kind;
		const evidenceRefs = rel.evidence.map((e) => `${e.repo}/${e.file}:${e.line}`).join('; ');
		const evidence = evidenceRefs || (rel.reference ? `ref: ${rel.reference}` : '—');
		return `| ${[rel.id, kindLabel, from, to, rel.status, evidence].join(' | ')} |`;
	});

	const byStatus: Record<string, number> = {};
	for (const rel of catalog.relations) byStatus[rel.status] = (byStatus[rel.status] ?? 0) + 1;

	const markdown = [
		`# All catalog relations (${catalog.relations.length})`,
		'',
		`| id | kind | from | to | status | evidence |`,
		'|---|---|---|---|---|---|',
		...rows,
		''
	].join('\n');

	writeFileSync(OUTPUT_PATH, markdown, 'utf8');
	console.log(
		`[relations] wrote ${OUTPUT_PATH} (${catalog.relations.length} relations: ${JSON.stringify(byStatus)})`
	);
}

main();

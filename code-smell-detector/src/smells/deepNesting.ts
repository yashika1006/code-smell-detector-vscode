// Detects deeply nested control structures (if / for / while)

export interface NestingWarning {
	startLine: number;
	endLine: number;
	message: string;
}

export function findDeepNesting(
	content: string,
	maxDepth = 4
): NestingWarning[] {
	const warnings: NestingWarning[] = [];

	const lines = content.split('\n');

	let depth = 0;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i].trim();

		// Increase depth when a block starts
		if (
			line.startsWith('if') ||
			line.startsWith('for') ||
			line.startsWith('while') ||
			line.startsWith('switch')
		) {
			depth++;
		}

		if (depth > maxDepth) {
			warnings.push({
				startLine: i,
				endLine: i,
				message: `Deep nesting detected (depth ${depth}). Consider refactoring.`,
			});
		}

		// Decrease depth when block ends
		if (line.includes('}')) {
			depth = Math.max(0, depth - 1);
		}
	}

	return warnings;
}

export interface DuplicateLogicWarning {
	startLine: number;
	endLine: number;
	message: string;
}

export function findDuplicateLogic(
	content: string
): DuplicateLogicWarning[] {
	const warnings: DuplicateLogicWarning[] = [];

	const lines = content.split('\n');
	const seenBlocks = new Map<string, number>();

	const BLOCK_SIZE = 8; // number of lines to compare

	for (let i = 0; i <= lines.length - BLOCK_SIZE; i++) {
		const block = lines
			.slice(i, i + BLOCK_SIZE)
			.map(line => line.trim())
			.join('\n');

		if (seenBlocks.has(block)) {
			const firstOccurrenceLine = seenBlocks.get(block)!;

			warnings.push({
				startLine: i,
				endLine: i + BLOCK_SIZE - 1,
				message: `Duplicate logic detected (similar code also at line ${firstOccurrenceLine + 1})`
			});
		} else {
			seenBlocks.set(block, i);
		}
	}

	return warnings;
}

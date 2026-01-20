export interface LongFunctionWarning {
	startLine: number;
	endLine: number;
	message: string;
}

export function findLongFunctions(
	content: string
): LongFunctionWarning[] {

	const warnings: LongFunctionWarning[] = [];
	const lines = content.split('\n');

	let functionStart = -1;

	for (let i = 0; i < lines.length; i++) {

		if (lines[i].includes('function') && functionStart === -1) {
			functionStart = i;
		}

		if (functionStart !== -1 && lines[i].includes('}')) {
			const length = i - functionStart + 1;

			if (length > 40) {
				warnings.push({
					startLine: functionStart,
					endLine: i,
					message: `Long function (${length} lines)`
				});
			}

			functionStart = -1;
		}
	}

	return warnings;
}

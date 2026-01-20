//reading files
import * as fs from 'fs';
import * as path from 'path';

export function getAllFiles(
	dir: string, // 'dir' = path of the current directory
	allFiles: string[] = [] // stores all file paths found so far
): string[] {
	const files = fs.readdirSync(dir);

	for (const file of files) {
		const fullPath = path.join(dir, file);

		if (file === 'node_modules') continue;  // Skip node_modules to avoid huge unnecessary files

		if (fs.statSync(fullPath).isDirectory()) { // If the current item is a folder,go inside it and collect its files
			getAllFiles(fullPath, allFiles);
		} else {
			allFiles.push(fullPath); // If it is a file, store its full path
		}
	}

	return allFiles;
}

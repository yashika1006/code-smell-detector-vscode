import * as vscode from 'vscode';  // VS Code Extension APIs (popups,commands)
import * as path from 'path'; // Node.js built-in module to handle file paths safely
import * as fs from 'fs';  // Node.js built-in module to read/write files from the system

import { getAllFiles } from './utils/fileUtils';
import { findLongFunctions } from './smells/longFunction';
import { findDeepNesting } from './smells/deepNesting';
import { findDuplicateLogic } from './smells/duplicateLogic';

let diagnosticCollection: vscode.DiagnosticCollection;

export function activate(context: vscode.ExtensionContext) { // Runs when the extension is activated

	diagnosticCollection =
		vscode.languages.createDiagnosticCollection('code-smell-detector');

	context.subscriptions.push(diagnosticCollection);

	const disposable = vscode.commands.registerCommand(
		'code-smell-detector.runAnalysis',
		async () => {

			const workspaceFolders = vscode.workspace.workspaceFolders; // Get folders opened in VS Code

			if (!workspaceFolders) { // If no folder is open, stop execution
				vscode.window.showInformationMessage('No workspace folder open.');
				return;
			}

			const folderPath = workspaceFolders[0].uri.fsPath;

			vscode.window.showInformationMessage(
				`Reading folder: ${folderPath}`
			);

			const allFiles = getAllFiles(folderPath); // Get all files from the project folder

			const codeFiles = allFiles.filter(file =>
				file.endsWith('.ts') ||
				file.endsWith('.tsx') ||
				file.endsWith('.js')
			);

			vscode.window.showInformationMessage(
				`Found ${codeFiles.length} code files`
			);

			diagnosticCollection.clear(); // Remove old warnings before new analysis

			let smellCount = 0;

			for (const filePath of codeFiles) {
	const content = fs.readFileSync(filePath, 'utf-8');

	const longFunctionWarnings = findLongFunctions(content);
	const deepNestingWarnings = findDeepNesting(content);
	const duplicateLogicWarnings = findDuplicateLogic(content);

	const allWarnings = [
		...longFunctionWarnings,
		...deepNestingWarnings,
		...duplicateLogicWarnings
	];

	const diagnostics: vscode.Diagnostic[] = [];

	for (const warning of allWarnings) {
		const range = new vscode.Range(
			warning.startLine,
			0,
			warning.endLine,
			0
		);

		const diagnostic = new vscode.Diagnostic(
			range,
			warning.message,
			vscode.DiagnosticSeverity.Warning
		);

		diagnostics.push(diagnostic);
		smellCount++;
	}

	const uri = vscode.Uri.file(filePath);
	diagnosticCollection.set(uri, diagnostics);
}



			vscode.window.showInformationMessage(
				`Analysis complete. Found ${smellCount} long functions.`
			);
		}
		

	);

	context.subscriptions.push(disposable); // command cleanup when extension is deactivated Prevents memory leaks, duplicate command
}

export function deactivate() {
	// Runs when extension is deactivated 
}

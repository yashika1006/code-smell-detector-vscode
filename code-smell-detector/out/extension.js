"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode")); // VS Code Extension APIs (popups,commands)
const path = __importStar(require("path")); // Node.js built-in module to handle file paths safely
const fs = __importStar(require("fs")); // Node.js built-in module to read/write files from the system
// This function collects ALL files inside a folder (recursively)
function getAllFiles(dir, // 'dir' = path of the current directory
allFiles = [] // stores all file paths found so far
) {
    const files = fs.readdirSync(dir); // Reads all files/folders inside 'dir'
    for (const file of files) {
        const fullPath = path.join(dir, file); // Creates full path like: /folder/subfolder/file.ts
        if (file === 'node_modules')
            continue; // Skip node_modules to avoid huge unnecessary files
        if (fs.statSync(fullPath).isDirectory()) { // If the current item is a folder,go inside it and collect its files
            getAllFiles(fullPath, allFiles);
        }
        else { // If it is a file, store its full path
            allFiles.push(fullPath);
        }
    }
    return allFiles;
    // Return the complete list of file paths
}
function activate(context) {
    const disposable = vscode.commands.registerCommand('code-smell-detector.runAnalysis', async () => {
        const workspaceFolders = vscode.workspace.workspaceFolders; // Get folders opened in VS Code
        if (!workspaceFolders) { // If no folder is open, stop execution
            vscode.window.showInformationMessage('No workspace folder open.');
            return;
        }
        const folderPath = workspaceFolders[0].uri.fsPath;
        vscode.window.showInformationMessage(`Reading folder: ${folderPath}`);
        const allFiles = getAllFiles(folderPath); // Get all files from the project folder
        const codeFiles = allFiles.filter(file => file.endsWith('.ts') ||
            file.endsWith('.tsx') ||
            file.endsWith('.js'));
        vscode.window.showInformationMessage(`Found ${codeFiles.length} code files`);
        console.log(codeFiles);
    });
    context.subscriptions.push(disposable); // command cleanup when extension is deactivated Prevents memory leaks, duplicate command
}
function deactivate() {
    // Runs when extension is deactivated 
}
//# sourceMappingURL=extension.js.map
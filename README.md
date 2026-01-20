## code-smell-detector-vscode

In real-world software projects, codebases often grow large and difficult to understand. As files increase and logic becomes more complex, maintaining code quality becomes harder.

Code Smell Detector is a VS Code extension that performs basic static analysis on JavaScript and TypeScript files to detect common code smells directly inside the editor.

The goal of this project is to help developers identify problematic patterns early and understand how their code can be improved.

# Features

Detects long functions based on line count

Detects excessive if–else chains

Detects duplicate or repeated logic

Shows warnings directly inside VS Code using the Problems panel

Displays a summary of detected code smells after analysis

# How It Works

Reads all JavaScript and TypeScript files in the workspace

Parses file contents as plain text

Applies rule-based checks for specific code smells

Reports warnings using VS Code diagnostics

This extension uses simple static analysis techniques and does not execute or modify code.

# Tech Stack

VS Code Extension API

Node.js

TypeScript

# Why This Project Matters

Helps identify maintainability issues early

Encourages cleaner coding practices

Makes large codebases easier to understand

Serves as a learning project for understanding static code analysis

# About

Code Smell Detector is a beginner-friendly VS Code extension that analyzes JavaScript and TypeScript source files to detect basic code smells. It focuses on readability and maintainability by highlighting problematic patterns directly in the editor.

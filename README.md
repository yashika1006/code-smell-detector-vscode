# code-smell-detector-vscode
In real-world software projects, codebases often outlive the developers who originally wrote them. When developers leave a company, new developers struggle to understand existing code, leading to:

Poor readability

Unintentional bugs

Increased technical debt

Introduction of new code smells as the project grows

Over time, this makes the system harder to maintain and extend.Code Smell Detector is a VS Code extension designed to help developers understand, maintain, and improve legacy and growing codebases by automatically detecting common code smells and suggesting improvements — directly inside the editor.

This tool ensures that even when the original author is no longer available, the code remains clean, readable, and maintainable.

 
 # Features

Detects long and complex functions

Identifies excessive if–else chains

Finds duplicate or repeated logic

Flags poor naming of components, variables, and functions

Detects unused variables

Reports ESLint errors

Shows suggestions and warnings inside VS CodeHow It Works

Reads the project’s source code files

Performs static analysis on the code

Detects potential code smells based on defined rules

Displays insights and refactoring suggestions to the developer


# Tech Stack

VS Code Extension API

Node.js

TypeScript

ESLint


# Why This Project Matters

Helps new developers quickly understand unfamiliar code

Reduces dependency on original code authors

Prevents code quality degradation as the project scales

Encourages clean coding practices from early stages


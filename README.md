# 🚀 Baseline Checker: A Modern Web Compatibility Scanner

![npm](https://img.shields.io/npm/v/baseline-checker?color=brightgreen)
![Node Version](https://img.shields.io/badge/node-%3E%3D14-blue)
![License](https://img.shields.io/badge/license-MIT-orange)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)

**Baseline Checker** is a powerful **command-line tool** that scans your web projects to identify the use of **modern vs. non-baseline web features**.  
It ensures your codebase is **modern, maintainable, and browser-compatible** — aligning with **Google’s Baseline initiative**.

---

## 🧭 Table of Contents

1. [🧩 The Problem](#-the-problem)  
2. [💡 The Solution](#-the-solution)  
3. [✨ Features](#-features)  
4. [⚙️ How It Works](#️-how-it-works)  
5. [🚀 Getting Started](#-getting-started)  
6. [🛠️ Built With](#️-built-with)  
7. [🧪 Example Output](#-example-output)  
8. [🧩 Folder Structure](#-folder-structure)  
9. [📜 License](#-license)  
10. [🤝 Contributing](#-contributing)  
11. [🌐 Author](#-author)

---

## 🧩 The Problem

In today’s fast-evolving web landscape, it’s challenging for developers to know if they’re using **widely supported, modern browser features**.  
Manually checking large codebases for hundreds of APIs, CSS properties, and JS features is **tedious** and **error-prone**.

---

## 💡 The Solution

**Baseline Checker** automates this process.  
It’s a **Node.js-based tool** that scans your project directory, filters out irrelevant files (like `node_modules`), and generates a **comprehensive compatibility report**.

This empowers developers to:

- ✅ Verify that their code is **modern and future-proof**.  
- 🧐 Identify **legacy or experimental features** that may cause browser issues.  
- 📚 Learn which **modern APIs** can replace older ones.  
- 📄 Generate **shareable reports** in multiple formats — **JSON, CSV, DOCX, HTML, and PDF**.

---

## ✨ Features

- 🔍 **Comprehensive Scanning** – Recursively scans your entire project.  
- 🧠 **Intelligent Filtering** – Automatically skips irrelevant folders like `node_modules`, `.git`, `dist`, etc.  
- 📊 **Data-Driven Analysis** – Uses `baseline_data.json` containing hundreds of web features and their Baseline status.  
- 📑 **Multi-Format Reporting** – Generate reports in **JSON**, **CSV**, **DOCX**, **HTML**, and **PDF**.  
- 🖥️ **User-Friendly CLI** – Includes color-coded console output and progress bars for a better experience.  
- ⚙️ **Extensible Architecture** – Easily update or expand feature data via JSON without modifying core logic.

---

## ⚙️ How It Works

1. **Initialization:** Run the tool via CLI, pointing to your project directory.  
2. **File Discovery:** Recursively walks through directories to collect frontend files (`.js`, `.css`, `.html`, `.vue`, etc.).  
3. **Content Scanning:** Reads each file’s content to detect keywords matching entries in `baseline_data.json`.  
4. **Categorization:** Classifies each found feature as **Baseline** (widely supported) or **Non-Baseline** (new, experimental, or deprecated).  
5. **Report Generation:**  
   - Displays a summary in the console.  
   - Generates detailed reports in formats chosen by the user (**JSON**, **CSV**, **DOCX**, **HTML**, or **PDF**).

---

## 🚀 Getting Started

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) — **v14 or later** recommended.

---

### 📦 Installation

Install globally via npm:

```bash
npm install -g baseline-checker
```

### 👤 Usage

Run the scanner from the command line, providing the path to your project:

```bash
baseline-checker /path/to/your/project
```

#### Generate Specific Reports

- **JSON report**

```bash
baseline-checker /path/to/your/project --json
```

- **CSV report**

```bash
baseline-checker /path/to/your/project --csv
```

- **Word (DOCX) report**

```bash
baseline-checker /path/to/your/project --docx
```

- **PDF report**

```bash
baseline-checker /path/to/your/project --pdf
```

- **All reports at once**

```bash
baseline-checker /path/to/your/project --json --csv --docx --pdf
```

---

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const cliProgress = require('cli-progress');
const { SKIP_FILES, FRONTEND_EXTENSIONS, SKIP_FOLDERS } = require('./utils');

function scanFile(filePath, allFeatures) {
    const found = new Set();
    const ext = path.extname(filePath).toLowerCase();

    if (SKIP_FILES.has(ext) || !FRONTEND_EXTENSIONS.has(ext)) {
        return found;
    }

    try {
        const content = fs.readFileSync(filePath, 'utf-8').toLowerCase();
        for (const feat of allFeatures) {
            if (content.includes(feat.toLowerCase())) {
                found.add(feat);
            }
        }
    } catch (error) {
        console.warn(`Could not read file ${filePath}: ${error.message}`);
    }
    return found;
}

function scanFolder(folderPath, allFeatures, baselineFeatures, printConsole = false) {
    let filesList = [];
    function walkDir(currentPath) {
        const files = fs.readdirSync(currentPath, { withFileTypes: true });
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fullPath = path.join(currentPath, file.name);
            if (file.isDirectory()) {
                if (!SKIP_FOLDERS.has(file.name)) {
                    walkDir(fullPath);
                }
            } else {
                if (!SKIP_FILES.has(path.extname(file.name).toLowerCase())) {
                    filesList.push(fullPath);
                }
            }
        }
    }

    walkDir(folderPath);


    const totalFiles = filesList.length;
    console.log(`\n${chalk.cyan('[INFO]')}${chalk.magenta(' Scanning folder:')} ${chalk.yellow(folderPath)} (${chalk.green(`${totalFiles} files`)})`);

    const foundFeatures = new Set();
    const startTime = new Date();

    const progressBar = new cliProgress.SingleBar({
        format: `${chalk.yellow('Files')} |${chalk.green('{bar}')}| {percentage}% || {value}/{total} Files`,
        barCompleteChar: '\u2588',
        barIncompleteChar: '\u2591',
        hideCursor: true
    });
    progressBar.start(totalFiles, 0);

    for (const file of filesList) {
        const features = scanFile(file, allFeatures);
        features.forEach(feat => foundFeatures.add(feat));
        progressBar.increment();
    }

    progressBar.stop();
    const elapsed = (new Date() - startTime) / 1000;
    const speed = totalFiles / elapsed || 0;
    console.log(`${chalk.cyan('[INFO]')}${chalk.blue(' Scanned')} ${chalk.green(totalFiles)} ${chalk.blue('files in')} ${chalk.yellow(`${elapsed.toFixed(2)}s`)} (${chalk.magenta(`${speed.toFixed(2)} files/s`)})\n`);

    const baselineUsed = [...foundFeatures].filter(f => baselineFeatures.has(f)).sort();
    const nonBaselineUsed = [...foundFeatures].filter(f => !baselineFeatures.has(f)).sort();

    if (printConsole) {
        console.log(`${chalk.green('✅ Baseline features used')} (${baselineUsed.length}): ${baselineUsed.join(', ') || 'None'}`);
        console.log(`${chalk.red('❌ Non-Baseline features used')} (${nonBaselineUsed.length}): ${nonBaselineUsed.join(', ') || 'None'}\n`);
    }

    return { baselineUsed, nonBaselineUsed, totalFiles };
}

module.exports = { scanFile, scanFolder };
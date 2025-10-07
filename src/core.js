const path = require('path');
const fs = require('fs');
const chalk = require('chalk');
const { scanFolder } = require('./scanner/file_scanner');
const { detectFrontendFramework } = require('./scanner/filters');
const { loadFeatures, SKIP_FOLDERS } = require('./scanner/utils');
const { saveJson, saveCsv, saveWord, saveHtml } = require('./reports/report_generator');

async function main(scanPath, { featuresFile, json, csv, docx, html }) {
    const featuresDict = loadFeatures(featuresFile || path.join(__dirname, '..', 'config', 'baseline_data.json'));
    const baselineFeatures = new Set(Object.keys(featuresDict).filter(name => ['high', 'low'].includes(featuresDict[name]?.status?.baseline)));
    const allFeatureNames = new Set(Object.keys(featuresDict));

    if (!fs.existsSync(scanPath)) {
        console.error(chalk.red('[ERROR]'), `Path ${scanPath} does not exist.`);
        return;
    }

    let totalFilesScanned = 0;
    const cumulativeBaseline = new Set();
    const cumulativeNonBaseline = new Set();
    const folderReports = [];

    const foldersToScan = fs.readdirSync(scanPath, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory() && !SKIP_FOLDERS.has(dirent.name))
        .map(dirent => path.join(scanPath, dirent.name));

    for (const folder of foldersToScan) {
        try {
            if (detectFrontendFramework(folder)) {
                const { baselineUsed, nonBaselineUsed, totalFiles } = scanFolder(
                    folder,
                    allFeatureNames,
                    baselineFeatures,
                    true
                );
                baselineUsed.forEach(f => cumulativeBaseline.add(f));
                nonBaselineUsed.forEach(f => cumulativeNonBaseline.add(f));
                totalFilesScanned += totalFiles;
                folderReports.push({
                    name: folder,
                    files_scanned: totalFiles,
                    baseline_features: baselineUsed,
                    non_baseline_features: nonBaselineUsed,
                });
            }
        } catch (error) {
            console.warn(`Error scanning folder ${folder}: ${error.message}`);
        }
    }


    const reportData = {
        total_files_scanned: totalFilesScanned,
        baseline_features: [...cumulativeBaseline].sort(),
        non_baseline_features: [...cumulativeNonBaseline].sort(),
        folders: folderReports
    };

    console.log(`\n${chalk.green('[INFO]')} Scan completed! Total files scanned: ${chalk.yellow(totalFilesScanned)}`);
    console.log(`${chalk.green('✅ Baseline features used:')} ${cumulativeBaseline.size}`);
    console.log(`${chalk.red('❌ Non-Baseline features used:')} ${cumulativeNonBaseline.size}\n`);

    if (json) saveJson(reportData);
    if (csv) saveCsv(reportData);
    if (docx) await saveWord(reportData);
    if (html) saveHtml(reportData);
}

module.exports = { main };
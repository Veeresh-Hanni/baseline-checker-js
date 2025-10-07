const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const SKIP_FOLDERS = new Set(["node_modules", ".git", "dist", "build", ".vscode", "__pycache__", "$RECYCLE.BIN"]);
const SKIP_FILES = new Set([".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".mp4", ".mp3", ".zip", ".rar", ".exe"]);
const FRONTEND_EXTENSIONS = new Set([".html", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"]);

function loadFeatures(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        const jsonData = JSON.parse(data);
        const featuresDict = jsonData.features || {};
        console.log(chalk.green('[INFO]'), `Loaded ${Object.keys(featuresDict).length} features`);
        return featuresDict;
    } catch (error) {
        console.error(chalk.red('[ERROR]'), 'baseline_data.json not found!', error);
        return {};
    }
}

module.exports = {
    SKIP_FOLDERS,
    SKIP_FILES,
    FRONTEND_EXTENSIONS,
    loadFeatures
};
const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const { Parser } = require('json2csv');
const { Document, Packer, Paragraph, HeadingLevel, TextRun, AlignmentType } = require('docx');
const ejs = require('ejs');
const { jsPDF } = require("jspdf");

function saveJson(data, filename = 'baseline_report.json') {
    fs.writeFileSync(filename, JSON.stringify(data, null, 4), 'utf-8');
    console.log(chalk.yellow('[INFO]'), `scanned report saved as (${filename})`);
}

function saveCsv(data, filename = 'baseline_report.csv') {
    const fields = ['Folder', 'Files Scanned', 'Baseline Features', 'Non-Baseline Features'];
    const opts = { fields };
    const parser = new Parser(opts);
    const csv = parser.parse(data.folders.map(folder => ({
        'Folder': folder.name,
        'Files Scanned': folder.files_scanned,
        'Baseline Features': folder.baseline_features.join('; '),
        'Non-Baseline Features': folder.non_baseline_features.join('; ')
    })));
    fs.writeFileSync(filename, csv, 'utf-8');
    console.log(chalk.yellow('[INFO]'), `scanned report saved as (${filename})`);
}

async function saveWord(data, filename = "baseline_report.docx") {
    const doc = new Document({
        sections: [{
            children: [
                new Paragraph({
                    text: "Baseline Checker Report",
                    heading: HeadingLevel.TITLE,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ text: `Total Files Scanned: ${data.total_files_scanned || 0}` }),
                new Paragraph({ text: `Total Baseline Features Used: ${data.baseline_features.length}` }),
                new Paragraph({ text: `Total Non-Baseline Features Used: ${data.non_baseline_features.length}` }),
                ...data.folders.flatMap(folder => [
                    new Paragraph({
                        text: folder.name,
                        heading: HeadingLevel.HEADING_1,
                    }),
                    new Paragraph({ text: `Files Scanned: ${folder.files_scanned}` }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "Baseline Features: ", bold: true }),
                            new TextRun({ text: folder.baseline_features.join(', ') || 'None', color: "008000" }),
                        ],
                    }),
                    new Paragraph({
                        children: [
                            new TextRun({ text: "Non-Baseline Features: ", bold: true }),
                            new TextRun({ text: folder.non_baseline_features.join(', ') || 'None', color: "FF0000" }),
                        ],
                    }),
                    new Paragraph({ text: "" }),
                ]),
            ],
        }],
    });

    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(filename, buffer);
    console.log(chalk.yellow('[INFO]'), `scanned report saved as (${filename})`);
}

function savePdf(data, filename = "baseline_report.pdf") {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setTextColor(0, 0, 128);
    doc.text("Baseline Checker Report", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Files Scanned: ${data.total_files_scanned || 0}`, 15, 35);
    doc.text(`Total Baseline Features Used: ${data.baseline_features.length}`, 15, 45);
    doc.text(`Total Non-Baseline Features Used: ${data.non_baseline_features.length}`, 15, 55);

    let yPos = 70;

    data.folders.forEach(folder => {
        if (yPos > 260) {
            doc.addPage();
            yPos = 20;
        }
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 128);
        doc.text(folder.name, 15, yPos);
        yPos += 10;

        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Files Scanned: ${folder.files_scanned}`, 15, yPos);
        yPos += 10;

        doc.setTextColor(0, 128, 0);
        const baselineText = `Baseline Features: ${folder.baseline_features.join(', ') || 'None'}`;
        const baselineLines = doc.splitTextToSize(baselineText, 180);
        doc.text(baselineLines, 15, yPos);
        yPos += baselineLines.length * 7;

        doc.setTextColor(255, 0, 0);
        const nonBaselineText = `Non-Baseline Features: ${folder.non_baseline_features.join(', ') || 'None'}`;
        const nonBaselineLines = doc.splitTextToSize(nonBaselineText, 180);
        doc.text(nonBaselineLines, 15, yPos);
        yPos += nonBaselineLines.length * 7 + 5;
        doc.setTextColor(0, 0, 0);
    });

    doc.save(filename);
    console.log(chalk.yellow('[INFO]'), `scanned report saved as (${filename})`);
}


function saveHtml(data, filename = "baseline_report.html") {
    const templatePath = path.join(__dirname, 'template.ejs');
    const template = fs.readFileSync(templatePath, 'utf-8');

    const htmlContent = ejs.render(template, {
        total_files_scanned: data.total_files_scanned || 0,
        baseline_count: data.baseline_features.length,
        non_baseline_count: data.non_baseline_features.length,
        folders: data.folders || []
    });

    fs.writeFileSync(filename, htmlContent, 'utf-8');
    console.log(chalk.yellow('[INFO]'), `scanned report saved as (${filename})`);
}


module.exports = { saveJson, saveCsv, saveWord, saveHtml, savePdf };
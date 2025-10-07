#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const { main } = require('./core');

const program = new Command();

program
    .version('1.0.0')
    .description('Baseline Compatibility Scanner')
    .argument('<path>', 'Path to the project folder to scan')
    .option('--features <file>', 'Path to baseline features JSON')
    .option('--json', 'Generate JSON report')
    .option('--csv', 'Generate CSV report')
    .option('--docx', 'Generate Word report')
    .option('--html', 'Generate HTML report')
    .action(async (scanPath, options) => {
        try {
            await main(scanPath, options);
        } catch (error) {
            console.error(chalk.red('An unexpected error occurred:'), error);
            process.exit(1);
        }
    });

program.parse(process.argv);
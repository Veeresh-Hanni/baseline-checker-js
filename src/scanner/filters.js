const fs = require('fs');
const path = require('path');

function detectFrontendFramework(folderPath) {
    const files = fs.readdirSync(folderPath, { withFileTypes: true });

    for (const file of files) {
        const fullPath = path.join(folderPath, file.name);
        if (file.isDirectory()) {
            if (detectFrontendFramework(fullPath)) {
                return true;
            }
        } else {
            if (['.vue', '.svelte'].includes(path.extname(file.name).toLowerCase())) {
                return true;
            }
            if (file.name === 'package.json') {
                try {
                    const data = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
                    const deps = { ...data.dependencies, ...data.devDependencies };
                    if (['react', 'vue', '@angular/core', 'svelte'].some(fw => fw in deps)) {
                        return true;
                    }
                } catch (error) {
                    continue;
                }
            }
            if (['.js', '.jsx', '.ts', '.tsx', '.css', '.scss'].includes(path.extname(file.name).toLowerCase())) {
                const content = fs.readFileSync(fullPath, { encoding: 'utf-8', flag: 'r' }).toLowerCase();
                if (content.includes('import react') || content.includes('reactdom.render') || content.includes('new vue(') || content.includes('@component')) {
                    return true;
                }
            }
        }
    }
    return false;
}


module.exports = { detectFrontendFramework };
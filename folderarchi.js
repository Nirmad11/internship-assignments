const fs = require('fs');
const path = require('path');
 
// ─── Folder/File Architecture Definition ─────────────────────────────────────
 
const architecture = {
  name: 'my-project',
  type: 'folder',
  children: [
    {
      name: 'src',
      type: 'folder',
      children: [
        {
          name: 'controllers',
          type: 'folder',
          children: [
            { name: 'userController.js', type: 'file', content: '// User controller logic\n' },
            { name: 'authController.js', type: 'file', content: '// Auth controller logic\n' },
          ],
        },
        {
          name: 'models',
          type: 'folder',
          children: [
            { name: 'userModel.js', type: 'file', content: '// User model definition\n' },
          ],
        },
        {
          name: 'routes',
          type: 'folder',
          children: [
            { name: 'index.js', type: 'file', content: '// Route definitions\n' },
            { name: 'userRoutes.js', type: 'file', content: '// User-specific routes\n' },
          ],
        },
        {
          name: 'utils',
          type: 'folder',
          children: [
            { name: 'logger.js', type: 'file', content: '// Logger utility\n' },
            { name: 'helpers.js', type: 'file', content: '// Helper functions\n' },
          ],
        },
        { name: 'app.js', type: 'file', content: '// Express app entry point\n' },
      ],
    },
    {
      name: 'config',
      type: 'folder',
      children: [
        { name: 'db.js', type: 'file', content: '// Database configuration\n' },
        { name: 'env.js', type: 'file', content: '// Environment variables\n' },
      ],
    },
    {
      name: 'tests',
      type: 'folder',
      children: [
        { name: 'user.test.js', type: 'file', content: '// User tests\n' },
        { name: 'auth.test.js', type: 'file', content: '// Auth tests\n' },
      ],
    },
    {
      name: 'public',
      type: 'folder',
      children: [
        { name: 'index.html', type: 'file', content: '<!-- Public HTML -->\n' },
        {
          name: 'assets',
          type: 'folder',
          children: [
            { name: 'style.css', type: 'file', content: '/* Global styles */\n' },
            { name: 'main.js', type: 'file', content: '// Frontend JS\n' },
          ],
        },
      ],
    },
    { name: '.env', type: 'file', content: 'PORT=3000\nNODE_ENV=development\n' },
    { name: '.gitignore', type: 'file', content: 'node_modules/\n.env\ndist/\n' },
    { name: 'package.json', type: 'file', content: JSON.stringify({ name: 'my-project', version: '1.0.0', main: 'src/app.js', scripts: { start: 'node src/app.js', test: 'jest' } }, null, 2) + '\n' },
    { name: 'README.md', type: 'file', content: '# My Project\n\nProject description goes here.\n' },
  ],
};
 
// ─── Stats Tracker ────────────────────────────────────────────────────────────
 
const stats = { folders: 0, files: 0, skipped: 0 };
 
// ─── Core Builder ─────────────────────────────────────────────────────────────
 
function buildArchitecture(node, currentPath) {
  const fullPath = path.join(currentPath, node.name);
 
  if (node.type === 'folder') {
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      stats.folders++;
      log('folder', fullPath);
    } else {
      stats.skipped++;
      log('skip', fullPath);
    }
 
    if (node.children && node.children.length > 0) {
      for (const child of node.children) {
        buildArchitecture(child, fullPath);
      }
    }
  } else if (node.type === 'file') {
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, node.content || '', 'utf8');
      stats.files++;
      log('file', fullPath);
    } else {
      stats.skipped++;
      log('skip', fullPath);
    }
  }
}
 
// ─── Tree Printer ─────────────────────────────────────────────────────────────
 
function printTree(node, prefix = '', isLast = true) {
  const connector = isLast ? '└── ' : '├── ';
  const icon = node.type === 'folder' ? '📁' : '📄';
  console.log(`${prefix}${connector}${icon}  ${node.name}`);
 
  if (node.children) {
    const childPrefix = prefix + (isLast ? '    ' : '│   ');
    node.children.forEach((child, index) => {
      printTree(child, childPrefix, index === node.children.length - 1);
    });
  }
}
 
// ─── Logger ───────────────────────────────────────────────────────────────────
 
function log(type, filePath) {
  const relative = path.relative(process.cwd(), filePath);
  const colors = {
    folder: '\x1b[34m',  // blue
    file:   '\x1b[32m',  // green
    skip:   '\x1b[33m',  // yellow
    reset:  '\x1b[0m',
  };
  const labels = {
    folder: '[ FOLDER ]',
    file:   '[  FILE  ]',
    skip:   '[ EXISTS ]',
  };
  console.log(`  ${colors[type]}${labels[type]}${colors.reset}  ${relative}`);
}
 
// ─── Main ─────────────────────────────────────────────────────────────────────
 
function main() {
  const basePath = process.cwd();
 
  console.log('\x1b[36m');
  console.log('╔══════════════════════════════════════╗');
  console.log('║       🏗️   Folder Architect           ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('\x1b[0m');
 
  console.log('\x1b[1m📐 Architecture Preview:\x1b[0m');
  printTree(architecture);
  console.log();
 
  console.log('\x1b[1m🚧 Building Structure...\x1b[0m');
  console.log();
 
  try {
    buildArchitecture(architecture, basePath);
 
    console.log();
    console.log('\x1b[32m✅ Done!\x1b[0m');
    console.log(`\n  📁 Folders created : \x1b[34m${stats.folders}\x1b[0m`);
    console.log(`  📄 Files created   : \x1b[32m${stats.files}\x1b[0m`);
    console.log(`  ⏭️  Already existed : \x1b[33m${stats.skipped}\x1b[0m`);
    console.log(`\n  📍 Location        : \x1b[90m${path.join(basePath, architecture.name)}\x1b[0m`);
    console.log();
  } catch (err) {
    console.error('\x1b[31m❌ Error building architecture:\x1b[0m', err.message);
    process.exit(1);
  }
}
 
main();
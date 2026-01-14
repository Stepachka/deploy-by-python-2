const fs = require('fs-extra');
const path = require('path');
const MarkdownIt = require('markdown-it');
const minify = require('html-minifier').minify;

const md = new MarkdownIt();
const DIST_DIR = './dist';

// 1. Очистка папки dist
fs.emptyDirSync(DIST_DIR);

// 2. Чтение шаблона и маркдауна
const template = fs.readFileSync('./src/template.html', 'utf-8');
const markdownContent = fs.readFileSync('./src/content/index.md', 'utf-8');

// 3. Преобразование MD в HTML
const htmlContent = md.render(markdownContent);

// 4. Интеграция контента в шаблон
let finalHtml = template.replace('{{content}}', htmlContent);

// 5. Минификация HTML
finalHtml = minify(finalHtml, {
    collapseWhitespace: true,
    removeComments: true,
    minifyCSS: true
});

// 6. Запись файла
fs.writeFileSync(path.join(DIST_DIR, 'index.html'), finalHtml);

console.log('HTML built successfully!');
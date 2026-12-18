import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const content = fs.readFileSync(path.join(root, 'src/data/content.ts'), 'utf8');
const themesCss = fs.readFileSync(path.join(root, 'src/styles/themes.css'), 'utf8');
const sitemap = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
const failures = [];

const expectedMenu = [
  'الرئيسية', 'شركاتنا', 'صحافة الاقتصاد البرتقالي', 'الابتكار والتكنولوجيا',
  'الثقافة والفن', 'اراء وأقلام', 'الفعاليات', 'المكتبة الرقمية', 'من نحن'
];
const navBlock = content.match(/export const navigation = \[([\s\S]*?)\n\];/);
const actualMenu = navBlock ? [...navBlock[1].matchAll(/label:\s*'([^']+)'/g)].map((match) => match[1]) : [];
if (JSON.stringify(actualMenu) !== JSON.stringify(expectedMenu)) failures.push('The primary navigation labels/order differ from DESIGN.md.');

const themeBlock = app.match(/const themes = \[([\s\S]*?)\n\];/);
const themeIds = themeBlock ? [...themeBlock[1].matchAll(/\['([^']+)'\s*,\s*'[^']+'\]/g)].map((match) => match[1]) : [];
if (themeIds.length !== 14) failures.push(`Expected 14 themes, found ${themeIds.length}.`);
if (!app.includes("lazy(() => import('./components/HeroOrb'))")) failures.push('The hero canvas scene should be code-split/lazy-loaded.');
if (!app.includes('function PhotoImage') || !app.includes('srcSet=')) failures.push('Responsive photo image helper/srcset is missing.');
if (!app.includes('setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))')) failures.push('Count-up stat animation is missing.');
if (!app.includes('contact-panel')) failures.push('The enhanced contact panel is missing.');
for (const theme of themeIds.filter((id) => id !== 'signature')) {
  if (!themesCss.includes(`data-theme="${theme}"`)) failures.push(`Missing CSS definition for theme: ${theme}.`);
}

for (const sectionId of ['our-companies', 'press', 'technology', 'culture', 'opinions', 'events', 'library', 'newsletter', 'contact']) {
  if (!app.includes(`id="${sectionId}"`)) failures.push(`Missing home section anchor: ${sectionId}.`);
}

for (const required of ['siteDescription', 'featuredArticles', 'technologyArticles', 'cultureArticles', 'testimonials', 'events', 'libraryBooks']) {
  if (!content.includes(`export const ${required}`)) failures.push(`Missing content collection: ${required}.`);
}

if (!sitemap.includes('<urlset') || (sitemap.match(/<url>/g) || []).length < 8) failures.push('Sitemap is missing or incomplete.');
for (const relative of ['DESIGN.md', 'DECISIONS.md', 'CONTENT-TODO.md', 'brand-colors.json', 'public/assets/brand-reference.webp', 'src/components/HeroOrb.tsx', 'IMAGE-CREDITS.md']) {
  if (!fs.existsSync(path.join(root, relative))) failures.push(`Missing project deliverable: ${relative}.`);
}

if (failures.length) {
  console.error('Project verification failed:');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
console.log(`Project verification passed: ${actualMenu.length} menu items, ${themeIds.length} themes, home sections, content collections, and required assets.`);

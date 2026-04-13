import { promises as fs } from 'node:fs';
import path from 'node:path';

const projectsRoot = path.resolve(process.cwd(), 'public', 'assets', 'projects');
const outputFile = path.join(projectsRoot, 'projects.manifest.json');

const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.jfif']);

function normalizeSlashes(value) {
  return value.replace(/\\/g, '/');
}

function numericAwareSort(a, b) {
  const parsedA = Number.parseInt(path.parse(a).name, 10);
  const parsedB = Number.parseInt(path.parse(b).name, 10);

  const aIsNum = Number.isFinite(parsedA);
  const bIsNum = Number.isFinite(parsedB);

  if (aIsNum && bIsNum && parsedA !== parsedB) {
    return parsedA - parsedB;
  }

  return a.localeCompare(b, 'fr', { numeric: true, sensitivity: 'base' });
}

async function readTextFileIfExists(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return content.replace(/^\uFEFF/, '').trim();
  } catch {
    return '';
  }
}

async function listProjectDirectories() {
  const entries = await fs.readdir(projectsRoot, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true, sensitivity: 'base' }));
}

async function buildProject(projectFolderName) {
  const baseFolder = path.join(projectsRoot, projectFolderName);
  const titlesPath = path.join(baseFolder, 'titles.txt');
  const contentPath = path.join(baseFolder, 'content.txt');
  const imagesFolder = path.join(baseFolder, 'Images');

  const titleLines = (await readTextFileIfExists(titlesPath))
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const title = titleLines[0] ?? projectFolderName;
  const description = titleLines[1] ?? '';
  const details = await readTextFileIfExists(contentPath);

  let images = [];
  try {
    const imageEntries = await fs.readdir(imagesFolder, { withFileTypes: true });
    images = imageEntries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((fileName) => imageExtensions.has(path.extname(fileName).toLowerCase()))
      .sort(numericAwareSort)
      .map((fileName) => normalizeSlashes(path.posix.join('assets', 'projects', projectFolderName, 'Images', fileName)));
  } catch {
    images = [];
  }

  return {
    id: projectFolderName,
    title,
    description,
    details,
    images
  };
}

async function main() {
  const folders = await listProjectDirectories();
  const projects = await Promise.all(folders.map((folder) => buildProject(folder)));
  const payload = {
    generatedAt: new Date().toISOString(),
    projects
  };

  await fs.writeFile(outputFile, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Manifest generated: ${normalizeSlashes(path.relative(process.cwd(), outputFile))} (${projects.length} projects)`);
}

main().catch((error) => {
  console.error('Failed to generate projects manifest.');
  console.error(error);
  process.exitCode = 1;
});

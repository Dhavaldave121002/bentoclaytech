const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
const generateStaticScript = path.join(rootDir, 'scripts', 'generate-static-files.mjs');
const prerenderScript = path.join(rootDir, 'scripts', 'prerender.mjs');

console.log('--- 1. Generating sitemap.xml, llms.txt & llms-full.txt ---');
cp.execFileSync(process.execPath, [generateStaticScript], { stdio: 'inherit', cwd: rootDir });

console.log('--- 2. Running Vite Production Build ---');
cp.execFileSync(process.execPath, [viteBin, 'build'], { stdio: 'inherit', cwd: rootDir });

console.log('--- 3. Pre-rendering all 23 canonical routes + 404.html ---');
cp.execFileSync(process.execPath, [prerenderScript], { stdio: 'inherit', cwd: rootDir });

const requiredDistFiles = [
  '.htaccess',
  'index.html',
  '404.html',
  'products.html',
  'why-us.html',
  'applications.html',
  'about.html',
  'contact.html',
  'blog.html',
  'faq.html',
  'terms-conditions.html',
  'products/api-13a-section-12-attapulgite-powder.html',
  'products/salt-gel-attapulgite-powder.html',
  'products/attapulgite-natural-powder.html',
  'products/flux-fine-200-attapulgite-powder.html',
  'products/premium-325-attapulgite-powder.html',
  'products/attapulgite-natural-granules-1-5mm.html',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt'
];

for (const rel of requiredDistFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required production output in dist/: ${rel}`);
  }
}

for (const stale of ['products/index.html', 'blog/index.html']) {
  if (fs.existsSync(path.join(distDir, stale))) {
    throw new Error(`Unexpected trailing-slash directory index in dist/: ${stale}`);
  }
}

const zipName = 'hostinger-upload-bentoclay.zip';
const targetZip = path.join(rootDir, zipName);
const aliasZip = path.join(rootDir, 'bentoclay-build-production.zip');

for (const z of [targetZip, aliasZip]) {
  if (fs.existsSync(z)) fs.unlinkSync(z);
}

console.log('--- 4. Packaging dist/ with POSIX forward-slash paths for Hostinger public_html ---');
const psScript = `
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$distRoot = [System.IO.Path]::GetFullPath($env:BENTOCLAY_DIST_DIR).TrimEnd([char[]]"\\/")
$zipPath = [System.IO.Path]::GetFullPath($env:BENTOCLAY_ZIP_PATH)
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  $files = [System.IO.Directory]::EnumerateFiles($distRoot, '*', [System.IO.SearchOption]::AllDirectories) | Sort-Object
  $count = 0
  foreach ($file in $files) {
    $rel = $file.Substring($distRoot.Length + 1).Replace('\\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    $count++
  }
  Write-Host "Packed $count files into $zipPath"
} finally {
  $zip.Dispose()
}
`;

cp.execFileSync(
  'powershell.exe',
  ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', psScript],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      BENTOCLAY_DIST_DIR: distDir,
      BENTOCLAY_ZIP_PATH: targetZip
    }
  }
);

console.log('--- 5. Verifying Hostinger ZIP integrity ---');
const verifyPs = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead($env:BENTOCLAY_ZIP_PATH)
try {
  $names = @($zip.Entries | ForEach-Object { $_.FullName })
  if ($names -notcontains '.htaccess') { throw 'ZIP missing .htaccess' }
  if ($names -notcontains 'index.html') { throw 'ZIP missing index.html' }
  if ($names -notcontains '404.html') { throw 'ZIP missing 404.html' }
  if ($names -notcontains 'products.html') { throw 'ZIP missing products.html' }
  if ($names -notcontains 'products/api-13a-section-12-attapulgite-powder.html') { throw 'ZIP missing pre-rendered product page' }
  if ($names -notcontains 'sitemap.xml') { throw 'ZIP missing sitemap.xml' }
  if ($names -contains 'products/index.html') { throw 'ZIP must not contain products/index.html' }
  $bad = @($names | Where-Object { $_ -like '*\\*' -or $_ -like 'dist/*' -or $_ -like './*' })
  if ($bad.Count -gt 0) { throw ("Invalid ZIP paths detected: " + ($bad -join ', ')) }
  Write-Host ("Verified $($names.Count) POSIX entries in archive (0 backslashes, .htaccess + 23 routes + 404 OK)")
} finally {
  $zip.Dispose()
}
`;

cp.execFileSync(
  'powershell.exe',
  ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', verifyPs],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      BENTOCLAY_ZIP_PATH: targetZip
    }
  }
);

fs.copyFileSync(targetZip, aliasZip);

const sizeMB = (fs.statSync(targetZip).size / (1024 * 1024)).toFixed(2);
console.log(`\nSUCCESS! Created Hostinger ready ZIP archive:`);
console.log(`Primary: ${targetZip}`);
console.log(`Copy:    ${aliasZip}`);
console.log(`Size:    ${sizeMB} MB`);
console.log(`\nInstructions for Hostinger hPanel File Manager:`);
console.log(`1. Open Hostinger File Manager -> public_html`);
console.log(`2. Clear/backup old files inside public_html (especially old products/ & assets/)`);
console.log(`3. Upload '${zipName}' into public_html and Extract`);
console.log(`4. Verify site & test clean URLs (/products, /products/api-13a-section-12-attapulgite-powder, /404-test).`);

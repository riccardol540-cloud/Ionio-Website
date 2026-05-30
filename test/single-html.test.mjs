import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { createSingleHtml } from '../scripts/build-single-html.mjs'

test('createSingleHtml inlines local bundles and asset references', async () => {
  const distDir = await mkdtemp(path.join(tmpdir(), 'ionio-single-html-'))
  const assetsDir = path.join(distDir, 'assets')

  await mkdir(assetsDir)
  await writeFile(
    path.join(distDir, 'index.html'),
    [
      '<!doctype html>',
      '<html>',
      '<head>',
      '<link rel="icon" type="image/svg+xml" href="/favicon.svg">',
      '<link rel="stylesheet" crossorigin href="/assets/index.css">',
      '</head>',
      '<body>',
      '<img src="/assets/photo.png">',
      '<div id="root"></div>',
      '<script type="module" crossorigin src="/assets/index.js"></script>',
      '</body>',
      '</html>',
    ].join(''),
  )
  await writeFile(path.join(distDir, 'favicon.svg'), '<svg></svg>')
  await writeFile(path.join(assetsDir, 'index.css'), 'body{background:url("/assets/photo.png")}')
  await writeFile(path.join(assetsDir, 'index.js'), 'const img="/assets/photo.png"; console.log(img)')
  await writeFile(path.join(assetsDir, 'photo.png'), Buffer.from([137, 80, 78, 71]))

  const outFile = path.join(distDir, 'standalone.html')
  await createSingleHtml({ distDir, outFile })

  const html = await readFile(outFile, 'utf8')

  assert.match(html, /<style>body\{background:url\("data:image\/png;base64,/)
  assert.match(html, /<script type="module">const img="data:image\/png;base64,/)
  assert.match(html, /<img src="data:image\/png;base64,/)
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="data:image\/svg\+xml;base64,/)
  assert.doesNotMatch(html, /(?:src|href)="\/assets\//)
  assert.doesNotMatch(html, /url\("\/assets\//)
  assert.doesNotMatch(html, /"\/assets\/photo\.png"/)
})

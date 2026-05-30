import { readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const TEXT_ENCODER = new TextEncoder()

const MIME_TYPES = new Map([
  ['.avif', 'image/avif'],
  ['.css', 'text/css'],
  ['.eot', 'application/vnd.ms-fontobject'],
  ['.gif', 'image/gif'],
  ['.ico', 'image/x-icon'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.js', 'text/javascript'],
  ['.mp4', 'video/mp4'],
  ['.otf', 'font/otf'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.ttf', 'font/ttf'],
  ['.webm', 'video/webm'],
  ['.webp', 'image/webp'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
])

const LOCAL_ASSET_EXTENSIONS = [
  'avif',
  'eot',
  'gif',
  'ico',
  'jpg',
  'jpeg',
  'mp4',
  'otf',
  'png',
  'svg',
  'ttf',
  'webm',
  'webp',
  'woff',
  'woff2',
]

const localAssetPathPattern = `(?:\\/|\\.\\/|\\.\\.\\/)[^"'\`()\\s<>]+?\\.(${LOCAL_ASSET_EXTENSIONS.join('|')})(?:\\?[^"'\`()\\s<>]*)?`

function isExternalUrl(url) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url)
}

function mimeTypeFor(filePath) {
  return MIME_TYPES.get(path.extname(filePath).toLowerCase()) ?? 'application/octet-stream'
}

async function fileExists(filePath) {
  try {
    const result = await stat(filePath)
    return result.isFile()
  } catch {
    return false
  }
}

function resolveLocalUrl(url, baseDir, distDir) {
  if (!url || isExternalUrl(url)) return null

  const [urlPath] = url.split(/[?#]/, 1)
  const resolvedPath = urlPath.startsWith('/')
    ? path.join(distDir, urlPath.slice(1))
    : path.resolve(baseDir, urlPath)

  return resolvedPath
}

async function replaceAsync(value, pattern, replacer) {
  const matches = [...value.matchAll(pattern)]
  const replacements = await Promise.all(matches.map((match) => replacer(match)))
  let result = ''
  let lastIndex = 0

  matches.forEach((match, index) => {
    result += value.slice(lastIndex, match.index)
    result += replacements[index]
    lastIndex = match.index + match[0].length
  })

  return result + value.slice(lastIndex)
}

function createAssetInliner(distDir) {
  const cache = new Map()

  return async function inlineAsset(url, baseDir) {
    const filePath = resolveLocalUrl(url, baseDir, distDir)
    if (!filePath || !(await fileExists(filePath))) return url

    if (!cache.has(filePath)) {
      const bytes = await readFile(filePath)
      cache.set(filePath, `data:${mimeTypeFor(filePath)};base64,${bytes.toString('base64')}`)
    }

    return cache.get(filePath)
  }
}

async function rewriteLocalAssetReferences(value, baseDir, distDir, inlineAsset) {
  let result = await replaceAsync(
    value,
    new RegExp(`url\\((["']?)(${localAssetPathPattern})\\1\\)`, 'gi'),
    async ([original, quote, url]) => `url(${quote}${await inlineAsset(url, baseDir)}${quote})`,
  )

  result = await replaceAsync(
    result,
    new RegExp(`(["'\`])(${localAssetPathPattern})\\1`, 'gi'),
    async ([, quote, url]) => `${quote}${await inlineAsset(url, baseDir)}${quote}`,
  )

  result = await replaceAsync(
    result,
    /\b(src|href|poster)=("([^"]+)"|'([^']+)')/gi,
    async ([, attribute, quoted, doubleQuotedUrl, singleQuotedUrl]) => {
      const url = doubleQuotedUrl ?? singleQuotedUrl
      const quote = quoted[0]
      return `${attribute}=${quote}${await inlineAsset(url, baseDir)}${quote}`
    },
  )

  return result
}

async function inlineStylesheets(html, distDir, inlineAsset) {
  return replaceAsync(
    html,
    /<link\b([^>]*?)\bhref=("([^"]+)"|'([^']+)')([^>]*?)>/gi,
    async (match) => {
      const [, beforeHref, , doubleQuotedHref, singleQuotedHref, afterHref] = match
      const href = doubleQuotedHref ?? singleQuotedHref
      const filePath = resolveLocalUrl(href, distDir, distDir)

      if (!filePath || !(await fileExists(filePath)) || path.extname(filePath) !== '.css') {
        return match[0]
      }

      const css = await rewriteLocalAssetReferences(
        await readFile(filePath, 'utf8'),
        path.dirname(filePath),
        distDir,
        inlineAsset,
      )

      const attributes = `${beforeHref}${afterHref}`
        .replace(/\s*rel=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
        .replace(/\s*crossorigin(?:=("[^"]*"|'[^']*'|[^\s>]+))?/gi, '')
        .trim()
      return `<style${attributes ? ` ${attributes}` : ''}>${css}</style>`
    },
  )
}

async function inlineScripts(html, distDir, inlineAsset) {
  return replaceAsync(
    html,
    /<script\b([^>]*?)\bsrc=("([^"]+)"|'([^']+)')([^>]*?)>\s*<\/script>/gi,
    async (match) => {
      const [, beforeSrc, , doubleQuotedSrc, singleQuotedSrc, afterSrc] = match
      const src = doubleQuotedSrc ?? singleQuotedSrc
      const filePath = resolveLocalUrl(src, distDir, distDir)

      if (!filePath || !(await fileExists(filePath)) || path.extname(filePath) !== '.js') {
        return match[0]
      }

      const js = await rewriteLocalAssetReferences(
        await readFile(filePath, 'utf8'),
        path.dirname(filePath),
        distDir,
        inlineAsset,
      )

      const attributes = `${beforeSrc}${afterSrc}`
        .replace(/\s*crossorigin(?:=("[^"]*"|'[^']*'|[^\s>]+))?/gi, '')
        .trim()
      return `<script${attributes ? ` ${attributes}` : ''}>${js}</script>`
    },
  )
}

export async function createSingleHtml({
  distDir = path.resolve('dist'),
  outFile = path.resolve(distDir, 'ionio-homepage-standalone.html'),
} = {}) {
  const indexFile = path.join(distDir, 'index.html')
  const inlineAsset = createAssetInliner(distDir)

  let html = await readFile(indexFile, 'utf8')
  html = await inlineStylesheets(html, distDir, inlineAsset)
  html = await inlineScripts(html, distDir, inlineAsset)
  html = await rewriteLocalAssetReferences(html, distDir, distDir, inlineAsset)

  await writeFile(outFile, html)
  return outFile
}

async function main() {
  const [, , distArg = 'dist', outArg] = process.argv
  const distDir = path.resolve(distArg)
  const outFile = outArg ? path.resolve(outArg) : path.join(distDir, 'ionio-homepage-standalone.html')

  await createSingleHtml({ distDir, outFile })
  const sizeInMb = TEXT_ENCODER.encode(await readFile(outFile, 'utf8')).byteLength / 1024 / 1024
  console.log(`Created ${outFile} (${sizeInMb.toFixed(1)} MB)`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}

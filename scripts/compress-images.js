// 將相簿照片轉成 WebP，並把原檔移到 wedding-backup/（保留相同的資料夾結構）。
// 已經是 WebP 的照片不會再處理，因此可以重複執行。
import sharp from 'sharp'
import { createHash } from 'crypto'
import { existsSync } from 'fs'
import { copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from 'fs/promises'
import { basename, dirname, extname, join, relative } from 'path'
import { fileURLToPath } from 'url'

const PROJECT = join(dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES = join(PROJECT, 'src/assets/images')
const BACKUP = join(PROJECT, 'wedding-backup')

// 各資料夾的長邊上限（px），比例不變、不會放大
const FOLDERS = {
  Honeymoon: 800,
  Prewedding: 1440,
  RegisteringMarriage: 1440,
}
const CONVERT = ['.jpg', '.jpeg', '.png', '.gif']
const UNSUPPORTED = ['.heic', '.heif', '.mp4', '.mov']
// 依序嘗試，直到檔案比原檔小
const QUALITIES = [85, 80, 75]
const GIF_QUALITY = 70

const mb = bytes => (bytes / 1024 / 1024).toFixed(2)
const hash = buf => createHash('sha256').update(buf).digest('hex')

async function collect(dir) {
  if (!existsSync(dir)) return []
  const entries = await readdir(dir, { recursive: true, withFileTypes: true })
  return entries.filter(e => e.isFile()).map(e => join(e.parentPath, e.name))
}

async function encode(input, maxSide, animated) {
  const resize = { width: maxSide, height: maxSide, fit: 'inside', withoutEnlargement: true }
  if (animated) {
    return sharp(input, { animated: true, limitInputPixels: false })
      .resize(resize)
      .webp({ quality: GIF_QUALITY })
      .toBuffer()
  }
  let output
  for (const quality of QUALITIES) {
    // .rotate() 會套用 EXIF 方向，避免照片橫躺
    output = await sharp(input).rotate().resize(resize).webp({ quality }).toBuffer()
    if (output.length < input.length) break
  }
  return output
}

// 備份位置若已有不同內容的同名檔案，改用 -2、-3… 避免覆蓋
async function backupPath(rel, input) {
  const ext = extname(rel)
  const base = join(BACKUP, rel.slice(0, -ext.length))
  for (let n = 1; ; n++) {
    const target = n === 1 ? base + ext : `${base}-${n}${ext}`
    if (!existsSync(target) || hash(await readFile(target)) === hash(input)) return target
  }
}

async function moveFile(from, to) {
  await mkdir(dirname(to), { recursive: true })
  try {
    await rename(from, to)
  } catch (err) {
    if (err.code !== 'EXDEV') throw err
    await copyFile(from, to)
    await rm(from)
  }
}

let converted = 0, before = 0, after = 0
const warnings = []

for (const [folder, maxSide] of Object.entries(FOLDERS)) {
  for (const file of await collect(join(IMAGES, folder))) {
    const rel = relative(IMAGES, file)
    const ext = extname(file).toLowerCase()

    if (UNSUPPORTED.includes(ext)) {
      warnings.push(`${rel}：不支援 ${ext}，相簿不會顯示，請先轉成 JPG 或 GIF`)
      continue
    }
    if (!CONVERT.includes(ext)) continue

    const target = join(dirname(file), basename(file, extname(file)) + '.webp')
    if (existsSync(target)) {
      warnings.push(`${rel}：已有同名的 WebP，未轉檔，請改檔名後再執行`)
      continue
    }

    try {
      const input = await readFile(file)
      const output = await encode(input, maxSide, ext === '.gif')
      const backup = await backupPath(rel, input)
      await writeFile(target, output)
      await moveFile(file, backup)
      converted++
      before += input.length
      after += output.length
      console.log(`  OK    ${rel}  ${mb(input.length)} MB → ${mb(output.length)} MB`)
    } catch (err) {
      // 單張失敗不中斷；原檔仍在原位，網頁會繼續使用原檔
      if (existsSync(file)) await rm(target, { force: true })
      warnings.push(`${rel}：轉檔失敗（${err.message}）`)
    }
  }
}

if (converted) {
  console.log(`\n已轉換 ${converted} 張：${mb(before)} MB → ${mb(after)} MB，原檔已移到 wedding-backup/`)
} else {
  console.log('沒有需要轉換的照片')
}
if (warnings.length) {
  console.warn(`\n注意：\n${warnings.map(w => `  - ${w}`).join('\n')}`)
}

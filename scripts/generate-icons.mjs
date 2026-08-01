import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import pngToIco from 'png-to-ico'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')
const svg = readFileSync(join(publicDir, 'logo.svg'))

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon.png', size: 48 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
]

for (const { name, size } of sizes) {
  const buffer = await sharp(svg).resize(size, size).png().toBuffer()
  writeFileSync(join(publicDir, name), buffer)
}

const favicon32 = await sharp(svg).resize(32, 32).png().toBuffer()
const favicon16 = await sharp(svg).resize(16, 16).png().toBuffer()
const ico = await pngToIco([favicon16, favicon32])
writeFileSync(join(publicDir, 'favicon.ico'), ico)

console.log('Generated AI Wiki icons in public/')

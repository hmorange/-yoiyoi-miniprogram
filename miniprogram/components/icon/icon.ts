// icon.ts
import { ICON_MAP, ICON_PLACEHOLDER } from './icon-map'

// 将十六进制颜色 (#RRGGBB 或 #RGB) 解析为 "r,g,b"
function hexToRgb(hex: string): string | null {
  let h = hex.replace('#', '').trim()
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  if (h.length !== 6) return null
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  if ([r, g, b].some((n) => Number.isNaN(n))) return null
  return `${r},${g},${b}`
}

// 解析颜色属性：支持 #RRGGBB / rgba()/rgb()；currentColor / 非法值 → 黑色兜底
function resolveColor(color: string): string {
  if (!color || color === 'currentColor') return '0,0,0'
  const hex = hexToRgb(color)
  if (hex) return hex
  const m = color.match(/rgba?\(([^)]+)\)/)
  if (m) {
    const parts = m[1].split(',').map((s) => s.trim())
    return `${parts[0]},${parts[1]},${parts[2]}`
  }
  return '0,0,0'
}

// 微信不支持 WXSS background-image 里的 svg data-uri，
// 改用 <image> + base64 编码的完整 SVG，颜色在生成时确定。
function buildSvg(path: string, rgb: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
    `<path d="${path}" fill="rgb(${rgb})"/></svg>`
  // 微信 <image> 支持 base64 svg
  return 'data:image/svg+xml;base64,' + base64(svg)
}

function base64(str: string): string {
  // 小程序无 btoa，用基础实现
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let output = ''
  for (let i = 0; i < str.length; i += 3) {
    const c1 = str.charCodeAt(i) & 0xff
    const c2 = str.charCodeAt(i + 1) & 0xff
    const c3 = str.charCodeAt(i + 2) & 0xff
    output += chars[c1 >> 2]
    output += chars[((c1 & 3) << 4) | (c2 >> 4)]
    output += i + 1 < str.length ? chars[((c2 & 15) << 2) | (c3 >> 6)] : '='
    output += i + 2 < str.length ? chars[c3 & 63] : '='
  }
  return output
}

Component({
  properties: {
    name: {
      type: String,
      value: '',
      observer() {
        this.update()
      },
    },
    size: {
      type: Number,
      value: 48,
    },
    color: {
      type: String,
      value: 'currentColor',
      observer() {
        this.update()
      },
    },
  },
  data: {
    src: '',
  },
  lifetimes: {
    attached() {
      this.update()
    },
  },
  methods: {
    update() {
      const { name, color } = this.properties
      if (!name) {
        this.setData({ src: '' })
        return
      }
      const path = ICON_MAP[name]
      const rgb = resolveColor(color)
      if (!path) {
        console.warn(`[icon] 未收录的图标 name="${name}"，渲染占位`)
        this.setData({ src: buildSvg(ICON_PLACEHOLDER, rgb) })
        return
      }
      this.setData({ src: buildSvg(path, rgb) })
    },
  },
})


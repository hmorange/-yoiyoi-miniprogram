// status-bar.ts
function now(): string {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

Component({
  properties: {
    dark: { type: Boolean, value: false },  // 浅色背景用深字，深色背景用白字
    time: { type: String, value: now() },
  },
})

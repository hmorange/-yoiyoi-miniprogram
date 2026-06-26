// page-nav.ts
Component({
  properties: {
    title: { type: String, value: '' },
    color: { type: String, value: 'var(--color-text)' },
    delta: { type: Number, value: 1 },
  },
  methods: {
    onBack() {
      wx.navigateBack({ delta: this.properties.delta })
    },
  },
})

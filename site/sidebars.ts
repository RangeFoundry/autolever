import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// The build in order, one page per step; the footer's previous and next links follow it
export default {
  guide: [
    { type: 'doc', id: 'index', label: 'Introduction' },
    { type: 'doc', id: 'bom', label: 'BOM' },
    { type: 'doc', id: 'print', label: 'Print and mount' },
    { type: 'doc', id: 'wiring', label: 'Wiring' },
    { type: 'doc', id: 'tubing', label: 'Tubing' },
    { type: 'doc', id: 'flash', label: 'Flash and test' },
  ],
} satisfies SidebarsConfig

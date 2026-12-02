import { definePreview } from '@storybook/tanstack-react'

import '../src/styles.css'

export default definePreview({
  addons: [],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /date$/i,
      },
    },
  },
})

import { createCn } from 'cn/config'

export const cn = createCn({
  extend: {
    theme: {
      text: ['display', 'title', 'heading', 'body', 'small', 'term'],
      radius: ['edge'],
    },
  },
})

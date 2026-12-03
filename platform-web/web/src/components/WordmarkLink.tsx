import { createLink, type LinkComponent } from '@tanstack/react-router'

import { WordmarkAnchor } from '@/components/WordmarkAnchor'

const CreatedWordmarkLink = createLink(WordmarkAnchor)

export const WordmarkLink: LinkComponent<typeof WordmarkAnchor> = (props) => (
  <CreatedWordmarkLink {...props} />
)

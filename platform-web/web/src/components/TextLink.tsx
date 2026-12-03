import { createLink, type LinkComponent } from '@tanstack/react-router'

import { TextAnchor } from '@/components/TextAnchor'

const CreatedTextLink = createLink(TextAnchor)

export const TextLink: LinkComponent<typeof TextAnchor> = (props) => (
  <CreatedTextLink {...props} />
)

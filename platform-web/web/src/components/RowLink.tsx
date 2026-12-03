import { createLink, type LinkComponent } from '@tanstack/react-router'

import { RowAnchor } from '@/components/RowAnchor'

const CreatedRowLink = createLink(RowAnchor)

export const RowLink: LinkComponent<typeof RowAnchor> = (props) => (
  <CreatedRowLink {...props} />
)
